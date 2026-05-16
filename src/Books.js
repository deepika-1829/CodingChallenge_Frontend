import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api";

function Books() {

  const navigate = useNavigate();

  const [books, setBooks] = useState([]);

  const [searchIsbn, setSearchIsbn] = useState("");

  const [book, setBook] = useState({
    isbn: "",
    title: "",
    author: "",
    publicationYear: "",
  });

  const [editMode, setEditMode] = useState(false);

  
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
    fetchBooks();
  }, [navigate]);

  
  const fetchBooks = async () => {

    try {

      const response = await API.get(
        "/BookApi/ShowAllBook"
      );

      setBooks(response.data);

    } catch (error) {

      console.log(error);
    }
  };


  const searchBook = async () => {

    if (searchIsbn === "") {

      fetchBooks();

      return;
    }

    try {

      const response = await API.get(
        `/BookApi/getByIsbn/${searchIsbn}`
      );

      setBooks([response.data]);

    } catch (error) {

      alert("Book Not Found");
    }
  };

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  
  const addBook = async () => {

    try {

      await API.post(
        "/BookApi/AddBook",
        book
      );

      fetchBooks();

      setBook({
        isbn: "",
        title: "",
        author: "",
        publicationYear: "",
      });

    } catch (error) {

      console.log(error);
    }
  };


  const deleteBook = async (isbn) => {

    try {

      await API.delete(
        `/BookApi/Delete/${isbn}`
      );

      fetchBooks();

    } catch (error) {

      console.log(error);
    }
  };

  const editBook = (b) => {

    setBook(b);

    setEditMode(true);
  };

 
  const updateBook = async () => {
    try {
      await API.put(
        `/BookApi/Update/${book.isbn}`, book);
      fetchBooks();
      setEditMode(false);
      setBook({
        isbn: "",
        title: "",
        author: "",
        publicationYear: "",
      });
    } catch (error) {
      console.log(error);
    }
  };
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="top-bar">
        <h1>Book Management</h1>
        <button className="logout-btn" onClick={logout} > Logout  </button>
      </div>

      <div className="search-box">
        <input  type="text"  placeholder="Search By ISBN" value={searchIsbn} onChange={(e) =>
            setSearchIsbn(e.target.value)
          }/>

        <button onClick={searchBook}>  Search</button>
        <button onClick={fetchBooks}>  Show All</button>
      </div>

      {/* FORM */}

      <div className="form-box">

        <input type="text" name="isbn" placeholder="ISBN" value={book.isbn}
          onChange={handleChange} />

        <input type="text" name="title" placeholder="Book Title"   value={book.title}
          onChange={handleChange}  />

        <input  type="text"  name="author" placeholder="Author" value={book.author}
          onChange={handleChange} />

        <input type="number" name="publicationYear" placeholder="Publication Year" value={book.publicationYear}
          onChange={handleChange}  />

        {
          editMode ? (
            <button onClick={updateBook}>  Update Book  </button> ) : 
            (<button onClick={addBook}> Add Book </button>  )
        }

      </div>

      {/* TABLE */}

      <table>
      <thead>
          <tr>
            <th>ISBN</th>
            <th>Title</th>
            <th>Author</th>
            <th>Publication Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>

          {
            books.map((b) => (

              <tr key={b.isbn}>

                <td>{b.isbn}</td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.publicationYear}</td>

                <td>
                  <button className="edit-btn" onClick={() => editBook(b)}>  Edit  </button>
                  <button className="delete-btn" onClick={() => deleteBook(b.isbn)} >   Delete  </button>
                </td>
              </tr>
            ))
          }

        </tbody>
      </table>
    </div>
  );
}

export default Books;