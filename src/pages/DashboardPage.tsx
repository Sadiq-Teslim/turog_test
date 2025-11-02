import * as React from 'react';
import { usePosts } from '../hooks/usePosts';
import { Post } from '../types';
import { ItemCard } from '../components/ItemCard';
import { Modal } from '../components/Modal';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 10;

const DashboardPage: React.FC = () => {
  // 1. Get all logic and state from our custom hook
  const { posts, isLoading, error, addPost } = usePosts();

  // 2. Local UI state for the page
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedPost, setSelectedPost] = React.useState<Post | null>(null);

  // 3. Local state for the "Add New Post" form
  const [title, setTitle] = React.useState('');
  const [body, setBody] = React.useState('');

  // Loading state for pagination
  const [isPageLoading, setIsPageLoading] = React.useState(false);
  const pageTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // 4. Pagination Logic with loading simulation
  const paginatedPosts = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return posts.slice(startIndex, endIndex);
  }, [posts, currentPage]);

  // Handle page change with loading state
  const handlePageChange = React.useCallback((page: number) => {
    if (pageTimerRef.current) {
      clearTimeout(pageTimerRef.current);
    }

    setIsPageLoading(true);
    pageTimerRef.current = setTimeout(() => {
      setCurrentPage(page);
      setIsPageLoading(false);
    }, 500);
  }, []);

  React.useEffect(() => {
    return () => {
      if (pageTimerRef.current) {
        clearTimeout(pageTimerRef.current);
      }
    };
  }, []);

  // 5. Form submission handler (Requirement #3)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return; // Simple validation

    const formData = { title: title.trim(), body: body.trim() };
    if (!formData.title || !formData.body) {
      return;
    }

    addPost(formData);

    // Reset form and set page to 1 to see the new post
    setTitle('');
    setBody('');
    setCurrentPage(1);
    setIsPageLoading(false);
  };

  // 6. Handle loading and error states
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Skeleton Header */}
          <div className="mb-10 text-center space-y-4">
            <div className="w-3/4 md:w-1/2 h-12 bg-slate-800 rounded-lg mx-auto animate-pulse"></div>
            <div className="w-2/3 md:w-1/3 h-6 bg-slate-700 rounded-lg mx-auto animate-pulse"></div>
          </div>

          {/* Skeleton Form */}
          <section className="mb-12">
            <div className="bg-slate-900/80 rounded-2xl shadow-xl overflow-hidden border border-slate-800">
              <div className="p-6 sm:p-8 space-y-6">
                <div className="w-1/4 h-8 bg-slate-700 rounded-lg animate-pulse"></div>
                <div className="space-y-4">
                  <div className="w-full h-12 bg-slate-800 rounded-xl animate-pulse"></div>
                  <div className="w-full h-32 bg-slate-800 rounded-xl animate-pulse"></div>
                  <div className="w-40 h-12 bg-emerald-800/70 rounded-xl animate-pulse"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Skeleton Posts */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="w-48 h-8 bg-slate-800 rounded-lg animate-pulse"></div>
              <div className="w-20 h-8 bg-emerald-800/70 rounded-full animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-slate-900/80 border border-slate-800 rounded-xl shadow-lg p-6 space-y-4">
                  {/* Title skeleton */}
                  <div className="flex items-center justify-between">
                    <div className="w-3/4 h-6 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="w-6 h-6 bg-slate-700 rounded-full animate-pulse"></div>
                  </div>
                  
                  {/* Content skeleton */}
                  <div className="space-y-2">
                    <div className="w-full h-4 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="w-5/6 h-4 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="w-4/6 h-4 bg-slate-800 rounded-md animate-pulse"></div>
                  </div>

                  {/* Footer skeleton */}
                  <div className="flex items-center space-x-2 pt-2">
                    <div className="w-16 h-5 bg-emerald-800/70 rounded-full animate-pulse"></div>
                    <div className="w-20 h-5 bg-emerald-800/70 rounded-full animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skeleton Pagination */}
          <div className="flex justify-center mt-8">
            <div className="flex space-x-2">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="w-10 h-10 bg-slate-800 rounded-lg animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 7. Render the UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">Content</span>
            <span className="block bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-slate-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Manage your posts and content in one centralized location
          </p>
        </div>

        {error && (
          <div className="mb-8 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-6 py-4 text-rose-300 shadow-lg shadow-rose-500/10">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="font-semibold">We hit a snag while loading live posts.</p>
                <p className="text-sm mt-1 opacity-80">{error}. Showing curated Nigerian highlights instead.</p>
              </div>
            </div>
          </div>
        )}

        {/* Add New Post Section */}
        <section className="mb-12 transform hover:scale-[1.01] transition-all duration-300">
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-slate-700">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-200 flex items-center gap-2">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Create New Post
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M3 12h18M3 17h12" />
                    </svg>
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="block w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-600 shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200 text-slate-200 placeholder-slate-500"
                    placeholder="Enter post title..."
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="body" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                    Content
                  </label>
                  <textarea
                    id="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={4}
                    className="block w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-600 shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200 text-slate-200 placeholder-slate-500 resize-none"
                    placeholder="Write your post content..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500 transition-all duration-200 shadow-lg hover:shadow-emerald-500/20 gap-2">
                  <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create Post
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Posts List Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-200 flex items-center gap-2">
              <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2" />
              </svg>
              Latest Posts
            </h2>
            <span className="px-4 py-1.5 text-sm text-emerald-400 bg-emerald-900/30 rounded-full font-medium border border-emerald-500/20">
              {posts.length} Posts
            </span>
          </div>
          
          {isPageLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="bg-slate-900/80 border border-slate-800 rounded-xl shadow-lg p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-3/4 h-6 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="w-6 h-6 bg-slate-700 rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-4 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="w-5/6 h-4 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="w-4/6 h-4 bg-slate-800 rounded-md animate-pulse"></div>
                  </div>
                  <div className="flex items-center space-x-2 pt-2">
                    <div className="w-16 h-5 bg-emerald-800/70 rounded-full animate-pulse"></div>
                    <div className="w-20 h-5 bg-emerald-800/70 rounded-full animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedPosts.map((post) => (
                  <div 
                    key={post.id} 
                    className="transform hover:scale-[1.02] transition-all duration-300 hover:shadow-lg"
                    onClick={() => setSelectedPost(post)}
                  >
                    <ItemCard post={post} onClick={() => setSelectedPost(post)} />
                  </div>
                ))}
              </div>
              
              {paginatedPosts.length === 0 && (
                <div className="text-center py-12 bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-700">
                  <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-slate-300">No posts yet</h3>
                  <p className="mt-1 text-sm text-slate-400">Get started by creating a new post above.</p>
                </div>
              )}
            </>
          )}
        </section>

        {/* Pagination Section */}
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalItems={posts.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Modal for Post Details */}
        {selectedPost && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedPost(null)}
            title={selectedPost.title}
            children={
              <div className="space-y-6">
                {/* Author info */}
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {selectedPost.title.split('')[0]}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">
                      Nigerian Content Creator
                    </h4>
                    <p className="text-sm text-slate-400">
                      Content ID: #{selectedPost.id}
                    </p>
                  </div>
                </div>

                {/* Main content */}
                <div className="prose prose-invert prose-lg max-w-none">
                  <p className="text-slate-300 leading-relaxed">
                    {selectedPost.body.split('.').map((sentence, index) => (
                      sentence.trim() && (
                        <span key={index} className="block mb-4">
                          {sentence.trim() + '.'}
                        </span>
                      )
                    ))}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {['Nigerian Content', 'Featured', 'Trending'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            }
          />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;

