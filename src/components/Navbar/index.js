import './index.css'

const Navbar = props => {
  const {restoName, cartCount} = props
  return (
    <nav>
      <h1>{restoName}</h1>
      <div className="d-flex">
        <p>My Orders</p>
        <p className="count">{cartCount}</p>
      </div>
    </nav>
  )
}

export default Navbar
