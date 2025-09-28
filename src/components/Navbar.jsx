import React from 'react'
import "./Navbar.css"

const Navbar = () => {
    return (
        <div>
            <nav>
                <div className="logo">
                    <a href="#">
                        <img
                            src="https://tse2.mm.bing.net/th/id/OIP.8PgmzJ5s-3cewE7EP9-ggwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
                            alt="Logo"
                        />
                    </a>
                </div>

                <h1>DO Task</h1>

            </nav>
                <span className='tagline'>Plan Your Day</span>
        </div>
    )
}

export default Navbar
