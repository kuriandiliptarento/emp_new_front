import React, { useState, useEffect } from 'react'; // Import useEffect
import axios from 'axios';
import '../styles/FilterModal.css';

const FilterModal = ({ onClose, onApply, initialFilters }) => { // 🎯 Accept initialFilters prop
    
    // 1. Initialize local state using the values from initialFilters
    const [department, setDepartment] = useState(initialFilters.department || '');
    const [startDate, setStartDate] = useState(initialFilters.startDate || '');
    const [endDate, setEndDate] = useState(initialFilters.endDate || '');

    const [availableDepartments, setAvailableDepartments] = useState([]);
    const [loadingDepartments, setLoadingDepartments] = useState(true);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                // Adjust this URL to your actual departments endpoint
                const response = await axios.get('http://localhost:8080/departments/'); 
                // Assuming the response.data is an array of strings (e.g., ["HR", "IT"])
                setAvailableDepartments(response.data); 
            } catch (error) {
                console.error("Failed to fetch departments:", error);
                // Handle error (e.g., set error state or display a message)
            } finally {
                setLoadingDepartments(false);
            }
        };

        fetchDepartments();
    }, []); // Empty dependency array ensures this runs only once when the modal is opened

    const handleApply = () => {
        const filters = {
            department: department === 'All' ? '' : department,
            startDate: startDate || '',
            endDate: endDate || '',
        };
        onApply(filters);
    };

    // Note on Initialization: 
    // Since useState runs only on the *first* render, 
    // it successfully pulls the filters that were current when the modal was mounted.

    return (
        <div className="modal-backdrop"> 
            <div className="modal-content">
                
                {/* Close Button */}
                <span className="close-btn" onClick={onClose}>&times;</span>
                
                <h2>Set Employee Filters</h2>

                <div className="filter-options-group">
                    {/* --- Department Filter --- */}
                    <div className="filter-option">
                        <label htmlFor="department-select">Department</label>
                        {loadingDepartments ? (
                            <div>Loading departments...</div>
                        ) : (
                            <select 
                                id="department-select"
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                            >
                                {/* Option 1: The "All" option */}
                                <option value="">All Departments</option>
                                
                                {/* 🎯 CORRECTED MAPPING */}
                                {availableDepartments.map((deptObject) => (
                                    <option 
                                        // Use the unique ID for the key (Required for lists)
                                        key={deptObject.id} 
                                        
                                        // The value submitted with the form must be the string (dept_name)
                                        value={deptObject.dept_name}
                                    >
                                        {/* 💡 The text displayed in the dropdown must be the string */}
                                        {deptObject.dept_name} 
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    {/* --- Joining Date Filter Range --- */}
                    <div className="filter-date-group">
                        <label>Joining Date Range</label>
                        <div className="date-inputs">
                            <input 
                                type="date" 
                                placeholder="Start Date"
                                // 🎯 Input value is controlled by local 'startDate' state
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                            <span>to</span>
                            <input 
                                type="date" 
                                placeholder="End Date"
                                // 🎯 Input value is controlled by local 'endDate' state
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* --- Action Buttons --- */}
                <div className="modal-actions">
                    {/* ... (buttons) ... */}
                    <button onClick={handleApply} className="btn-apply">Apply</button>
                </div>
            </div>
        </div>
    );
};

export default FilterModal;