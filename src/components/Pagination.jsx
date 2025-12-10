const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
  const pagesToShow = 3;


  let start = Math.max(1, currentPage - 1);
  let end = Math.min(totalPages, start + pagesToShow - 1);

  if (end - start < pagesToShow - 1) {
    start = Math.max(1, end - pagesToShow + 1);
  }

  const pageNumbers = [];
  for (let i = start; i <= end; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-3 mt-8">

 
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((p) => p - 1)}
        className="px-3 py-1 bg-white border shadow rounded disabled:opacity-40"
      >
        Prev
      </button>

  
      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => setCurrentPage(num)}
          className={`px-3 py-1 rounded shadow 
            ${currentPage === num ? "bg-blue-600 text-white" : "bg-white"}`}
        >
          {num}
        </button>
      ))}

     
      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((p) => p + 1)}
        className="px-3 py-1 bg-white border shadow rounded disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
