function Pagination({ total, perPage, setPage }) {

  const pages = Math.ceil(total / perPage);

  let arr = [];

  for (let i = 1; i <= pages; i++) {
    arr.push(i);
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">

      {arr.map((num) => (
        <button
          key={num}
          onClick={() => setPage(num)}
          className="px-3 py-2 border rounded-lg hover:bg-yellow-600 hover:text-white transition cursor-pointer"
        >
          {num}
        </button>
      ))}

    </div>
  );
}

export default Pagination;