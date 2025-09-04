import { useState } from 'react';
import type { Application } from '../types';
import './AddApplicationModal.css';

interface AddApplicationModalProps {
  userId: string;
  onSubmit: (application: Omit<Application, 'id'>) => void;
  onClose: () => void;
}

const AddApplicationModal = ({ userId, onSubmit, onClose }: AddApplicationModalProps) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0], // Today's date as default
    company: '',
    position: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.company.trim() && formData.position.trim()) {
      onSubmit({
        ...formData,
        userId
      });
      setFormData({ date: new Date().toISOString().split('T')[0], company: '', position: '' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder="Enter company name"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="position">Position</label>
            <input
              type="text"
              id="position"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              placeholder="Enter position title"
              required
            />
          </div>
          
          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddApplicationModal;