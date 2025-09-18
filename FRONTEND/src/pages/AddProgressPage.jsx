import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProgressForLandscaper } from '../api/progressApi';
import ProgressPostCard from '../components/ProgressPostCard';  
import { PlusCircle } from 'lucide-react';

const AddProgressPage = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

 
  const landscaperId = "68b2fb2bb76e3a06d4018fb7"; // <-- REplacing this with auth landscaper ID

  useEffect(() => {
    const fetchPosts = async () => {
      if (!landscaperId) {
        setError("No landscaper ID provided.");
        setIsLoading(false);
        return;
      }
      try {
        const data = await getProgressForLandscaper(landscaperId);
        setPosts(data);
      } catch (err) {
        setError('Failed to fetch progress posts.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [landscaperId]);  

  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8 pt-24">
      <div className="max-w-4xl mx-auto">
        {/* Header and Add Button */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Progress Feed</h1>
          <Link
            to="/createprogress"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition-transform hover:scale-105"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Add New Progress
          </Link>
        </div>

        {/* ContentArea */}
        {isLoading && <p className="text-center text-gray-600">Loading posts...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        
        {!isLoading && !error && (
          <div className="space-y-8">
            {posts.length > 0 ? (
              posts.map((post) => (
                <ProgressPostCard key={post._id} post={post} />
              ))
            ) : (
              <p className="text-center text-gray-500 bg-white p-6 rounded-lg shadow-sm">
                You haven't posted any progress updates yet. Click the button above to get started!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProgressPage;
