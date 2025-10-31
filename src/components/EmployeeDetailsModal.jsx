// EmployeeDetailsModal.jsx (Create this new file)

import React from 'react';
// Re-use your modal styling
import '../styles/FilterModal.css'; 

const EmployeeDetailsModal = ({ employee, onClose }) => {
    
    // You should format the joining date for readability if possible
    const formattedJoiningDate = employee.joiningDate ? 
        new Date(employee.joiningDate).toLocaleDateString('en-US') : 'N/A';
        
    return (
        <div className="modal-backdrop"> 
            <div className="modal-content" style={{ maxWidth: '600px' }}>
                
                <span className="close-btn" onClick={onClose}>&times;</span>
                
                <h3>Employee Details: {employee.name}</h3>

                <div className="details-group">
                    {/* Map through all fields to display them */}
                    <div className="detail-item">
                        <strong>Employee ID:</strong> <span>{employee.id}</span>
                    </div>
                    <div className="detail-item">
                        <strong>Full Name:</strong> <span>{employee.name}</span>
                    </div>
                    <div className="detail-item">
                        <strong>Role:</strong> <span>{employee.role}</span>
                    </div>
                    <div className="detail-item">
                        <strong>Department:</strong> <span>{employee.department}</span>
                    </div>
                    <div className="detail-item">
                        <strong>Salary:</strong> <span>₹{employee.salary ? employee.salary.toLocaleString() : 'N/A'}</span>
                    </div>
                    <div className="detail-item">
                        <strong>Joined Date:</strong> <span>{formattedJoiningDate}</span>
                    </div>
                    {/* Add any other fields you have in your Employee entity */}
                </div>

                <div className="modal-actions" style={{ marginTop: '20px' }}>
                    <button onClick={onClose} className="btn-cancel">Close</button>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetailsModal;