import { Form } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { PiFilmSlateLight } from "react-icons/pi";
import { Link } from 'react-router-dom';
import { Detail_Context } from './App';
import { useContext } from 'react';

function Header() {
    const { search, setsearch, setSubmitSearch, favorites } = useContext(Detail_Context);

    const getSearchData = (e) => {
        const value = e.target.value;
        setsearch(value);

        // If input becomes empty, reset the search
        if (value.trim() === "") {
            setSubmitSearch("");
        }
    }
    const handleSearch = (e) => {
        e.preventDefault();
        setSubmitSearch(search.trim());
        console.log("Searchdata:", search);
    }
    const clearSearch = () => {
        setsearch("");
        setSubmitSearch("");
    };
    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark" expand="lg">
                <Container>
                    <Navbar.Brand as={Link} to="/" onClick={clearSearch}>
                        <PiFilmSlateLight />Movie Hub
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="main-navbar" />
                    <Navbar.Collapse id="main-navbar">

                        <Nav className="ms-auto align-items-lg-center">
                            <Form className="d-flex me-lg-3 my-2 my-lg-0" onSubmit={handleSearch} >
                                <Form.Control
                                    type="search"
                                    placeholder="Search and press Enter"
                                    aria-label="Search"
                                    value={search}
                                    onChange={getSearchData}
                                />

                            </Form>
                            <Nav.Link as={Link} to="/latest" onClick={clearSearch}
                            >
                                Latest Movies
                            </Nav.Link>
                            <Nav.Link as={Link} to="/popular" onClick={clearSearch}>
                                Popular Movies
                            </Nav.Link>
                            <Nav.Link as={Link} to="/comedy" onClick={clearSearch}>
                                Comedy Movies
                            </Nav.Link>
                            <Nav.Link as={Link} to="/favorites" onClick={clearSearch}>
                                Favorites ({favorites.length})
                            </Nav.Link>

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

        </>
    );
}

export default Header;