import { Component } from "react";

class Navbar extends Component{
    render()
    {
        return(
            <>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid justify-content-center">
                    <a className="navbar-brand fs-1 fw-bold" href="/">
                        NEWSY
                    </a>
                </div>
                </nav>
            </>
        )
    }
}
export default Navbar;