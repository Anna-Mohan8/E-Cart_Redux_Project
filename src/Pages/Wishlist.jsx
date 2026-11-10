import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import Card from 'react-bootstrap/Card';
import Header from '../Components/Header'
import { useSelector } from 'react-redux';
 



function Wishlist() {
  const userWishlist = useSelector(state=>state.wishlistReducer)
  return (
    <>
    <Header />
    <div className='container my-5'>
     {userWishlist?.length>0 ?
        <>
            <h1 className='pt-5 text-primary fw-bold'>Wishlist</h1>
        <div className="row pt-5">
        {/* Duplicate column according to products */}
        {
          userWishlist?.map(item=>(
             <div className="col-3">
              
            {/*cards */}
      <Card className='shadow p-2' >
      <Card.Img style={{height:"250px"}} variant="top" src={item?.thumbnail} />
      <Card.Body className='text-center'>
        <Card.Title>{item?.title}</Card.Title>
        <div className='d-flex justify-content-evenly'>
          <button className='btn text-danger fs-4'><FontAwesomeIcon icon={faHeartCircleXmark} /></button>
          <button className='btn text-success fs-4'><FontAwesomeIcon icon={faCartShopping} /></button>

        </div>
      
       </Card.Body>
      </Card>

        </div>

          ))
      }
  
    </div>
    </>
    :
    <div className='d-flex justify-content-center align-items-center flex-column'>
      <img className='img-fluid' src="https://cdn1.iconscout.com/illustration/premium/thumb/empty-cart-7359557-6024626" alt=""/>
      <h1>Your wishlist is empty</h1>
      <Link to={'/'} classNamebtn btn-primary></Link>

    </div>
    }
    </div>
   </>
  )
}

export default Wishlist
