import './index.css'

const Navbar = props => {
  const {restoName, cart} = props
  return (
    <nav>
      <h1>{restoName}</h1>
      <p>My Orders</p>
      <p>{cart}</p>
    </nav>
  )
}

export default Navbar
