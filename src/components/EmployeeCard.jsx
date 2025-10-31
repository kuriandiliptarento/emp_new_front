import React, { useState, useEffect } from 'react';
import '../styles/EmployeeCard.css'

const EmployeeCard = ({ employee, onCardClick }) => {
    const handleClick = () => {
    // Call the function passed from the parent, providing the current employee object
    onCardClick(employee); 
  };
  return (
    <div className="employee-card" onClick={handleClick}>
      {/* <div className="info-group">
        <span className="label">Name:</span>
        <span className="value name-value">{employee.name} (ID: {employee.id})</span>
      </div>
      <div className="info-group">
        <span className="label">Role:</span>
        <span className="value">{employee.role}</span>
      </div>
      <div className="info-group">
        <span className="label">Dept:</span>
        <span className="value">{employee.department}</span>
      </div>
      <div className="info-group">
        <span className="label">Salary:</span>
        <span className="value">₹{employee.salary ? employee.salary.toLocaleString() : 'N/A'}</span>
      </div>
      <div className="info-group">
        <span className="label">Joined:</span>
        <span className="value">{employee.joiningDate}</span>
      </div> */}
        <div className='id-space'></div>
        <div className='id-section'>
            <div className='id-container'>
                <span className="id-value">{employee.id}</span>
            </div>
        </div>
        <div className='name-section'>
            {/* <div className='name-container'> */}
                <span className="name-value">{employee.name}</span>
            {/* </div> */}
            <div className='role-container'>
                <span className="role-value">{employee.role}</span>
            </div>
        </div>
        <div className='line-section'>
            {/* <div className='line-arrow'> */}
                <div className='line'></div>
                {/* &#8594; */}
            {/* </div> */}
        </div>
        <div className='dept-section'>
            <span className="value">{employee.department}</span>
        </div>
    </div>
  );
}; 

export default EmployeeCard;