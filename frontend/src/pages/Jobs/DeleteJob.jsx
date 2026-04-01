import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DeleteJob = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/jobs/${id}`);
            alert('Job deleted successfully!');
            navigate('/recruiter');
        } catch (err) {
            alert('Failed to delete job');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20">
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Delete Job</h2>
                <p className="text-gray-600 mb-6">Are you sure you want to delete this job? This action cannot be undone.</p>
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate('/recruiter')}
                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-md hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDelete}
                        className="flex-1 bg-red-600 text-white py-3 rounded-md hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteJob;