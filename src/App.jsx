import { Suspense } from 'react'
import './App.css'
import Heading from './components/Heading'
import Navbar from './components/Navbar'
import OrderContainer from './components/OrderContainer'
import States from './components/States'
import { ToastContainer, Bounce } from 'react-toastify'

const loadOrders = () => fetch('/orders.json').then(res => res.json())

function App() {

  const ordersPromise = loadOrders()
  // console.log(ordersPromise);

  return (
    <>
      <header className='w-10/12 mx-auto py-3'>
        <Navbar></Navbar>
      </header>

      <main>
        <section>
          <Heading>Kitchen Room</Heading>
        </section>
        <section>
          <Suspense fallback={<div className='text-center'><span className="loading loading-spinner loading-xl text-warning"></span></div>}>
            <OrderContainer promise={ordersPromise}></OrderContainer>
          </Suspense>
        </section>
      </main>


      <ToastContainer position="top-right"
                      autoClose={5000}
                      hideProgressBar={false}
                      newestOnTop={false}
                      closeOnClick={false}
                      rtl={false}
                      pauseOnFocusLoss
                      draggable
                      pauseOnHover
                      transition={Bounce}>                   
      </ToastContainer>
    </>
  )
}

export default App
