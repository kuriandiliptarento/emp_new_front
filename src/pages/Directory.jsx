import React, { useState, useEffect ,useRef } from 'react';
import axios from 'axios'; 
import { FiFilter } from 'react-icons/fi';
import '../styles/Directory.css'; 
import FilterModal from '../features/FilterModal'
import EmployeeCard from '../components/EmployeeCard'
import EmployeeDetailsModal from '../components/EmployeeDetailsModal'

const Directory = () => {
  // State and Logic
  // const [count, setCount] = React.useState(0);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
//   const backToTopRef = useRef(null);

    // 🎯 NEW STATE: To control the employee details modal
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

    // 🎯 NEW STATE: To hold the data of the employee currently being viewed
    const [currentEmployee, setCurrentEmployee] = useState(null);

    // 🎯 NEW HANDLER: Opens the modal and sets the selected employee
    const openDetailsModal = (employee) => {
        setCurrentEmployee(employee);
        setIsDetailsModalOpen(true);
    };

    const closeDetailsModal = () => {
        setIsDetailsModalOpen(false);
        setCurrentEmployee(null); // Clear the employee data when closing
    };

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  // State that holds the currently applied filters
  const [currentFilters, setCurrentFilters] = useState({
    department: '',
    startDate: '',
    endDate: '',
  }); // Initialize with empty values

  const handleApplyFilters = (filters) => {
    // 1. Store the new filters in state
    setCurrentFilters(filters);
    
    // 2. Close the modal
    closeFilterModal();
    
    // 3. Immediately trigger a re-fetch with the new filters
    // We call fetchEmployees with 'filters' directly to avoid stale state issues.
    fetchEmployees(filters); 
    
    console.log("Filters Applied and Data Re-fetched:", filters);
  };

  const openFilterModal = () => {
    setIsFilterModalOpen(true);
  };

  const closeFilterModal = () => {
    setIsFilterModalOpen(false);
  };

  const fetchEmployees = async (filters = currentFilters) => {
    try {
      setLoading(true);
      
      // Construct URLSearchParams for clean query string creation
      const params = new URLSearchParams();

      // Add parameters only if they have a non-empty value
      if (filters.department) {
        params.append('department', filters.department);
      }
      if (filters.startDate) {
        params.append('startDate', filters.startDate);
      }
      if (filters.endDate) {
        params.append('endDate', filters.endDate);
      }

      // Append the generated query string to the base URL
      const response = await axios.get(
        `http://localhost:8080/employee/?${params.toString()}`
      );
      
      setEmployees(response.data);
      setError(null);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch employee data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const [visible, setVisible] = useState(false);

	const toggleVisible = () => {
		const scrolled = document.documentElement.scrollTop;
		if (scrolled > 300) {
			setVisible(true);
		} else if (scrolled <= 300) {
			setVisible(false);
		}
	};

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth"
			/* you can also use 'auto' behaviour
         in place of 'smooth' */
		});
	};

	window.addEventListener("scroll", toggleVisible);

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading && employees.length === 0) {
    return <div>Loading employee data...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  if (employees.length === 0) {
    return <div>No employees found.</div>;
  }

  return (
    <div className='directory-container'>
        <div className='filter-btn-container'>
            <button onClick={openFilterModal} className="filter-button">
                {/* 🎯 Place the icon component right before the text */}
                <FiFilter style={{}} /> 
                Set Filters
            </button>
        </div>

        <div className='card-container'>
            {employees.map((employee) => (
                <EmployeeCard 
                    // 1. Pass the individual employee object as a prop
                    employee={employee} 
                    key={employee.id} 
                    onCardClick={openDetailsModal}
                />
            ))}
        </div>

        {isFilterModalOpen && (
            <FilterModal 
            //   employee={currentEmployee}
            onClose={closeFilterModal}
            onApply={handleApplyFilters}
            initialFilters={currentFilters}
            />
        )}

        {isDetailsModalOpen && currentEmployee && (
            <EmployeeDetailsModal
                employee={currentEmployee}
                onClose={closeDetailsModal}
            />
        )}

        <button className= 'scroll-top-btn' onClick={scrollToTop} style={{ display: visible ? "flex" : "none" }}>&#8593; Top </button>

    </div>
  );
};

export default Directory;