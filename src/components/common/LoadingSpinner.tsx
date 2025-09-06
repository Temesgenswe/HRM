const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#03522D]"></div>
      <span className="ml-2 text-[#03522D]">Loading data...</span>
    </div>
  );
};

export default LoadingSpinner;
