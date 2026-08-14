import "./Pagination.css";

const Pagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
}) => {

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (

    <div className="pagination">

      <button
        onClick={prevPage}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      {

        pages.map((page) => (

          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={
              currentPage === page
                ? "active-page"
                : ""
            }
          >

            {page}

          </button>

        ))

      }

      <button
        onClick={nextPage}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

    </div>

  );

};

export default Pagination;