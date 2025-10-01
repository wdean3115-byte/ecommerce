

function Header(){
  return(
     <header>
      <div className="container nav">
        <div className="brand">Helloooo</div>
        <div className="search"><input placeholder="Search products, e.g. " /></div>
        <div className="actions">
          <a href="#" aria-label="Account">Account</a>
          <a href="#" className="ml-12" aria-label="Cart">Cart (0)</a>
        </div>
      </div>
    </header>
  );
}
function Product(props){
  return(
    <article className="card">
          <img src="https://prd.place/600/400?text=Product+1" alt="Product 1" />
          <div className="card-body">
            <h3 className="title">Classic Sneakers</h3>
            <p className="product-desc">Comfortable everyday sneakers.</p>
            <div className="price-row">
              <div className="price">$59</div>
            </div>
          </div>
        </article>
  )
}

function App(){
  return(
    <>
    
   <Header/>
    <main className="container">
      <section className="pt-18"></section>
      <section className="grid">
        <Product 
        img=""
        title=""
        description=""
        price="5.00$"
        />
         <Product 
        img=""
        title=""
        description=""
        price="5.00$"
        />
        <Product img="" title="" description="" price="5.00$"/>
        <Product img="" title="" description="" price="5.00$"/>
        <Product img="" title="" description="" price="5.00$"/> 
        <Product img="" title="" description="" price="5.00$"/>
        <Product img="" title="" description="" price="5.00$"/>



      </section>
    </main>

    <footer>
      <div className="container">
        <div className="footer-text">© 2025 ShopSimple — Built for demo. · <a href="#">Privacy</a> · <a href="#">Terms</a></div>
      </div>
    </footer>
    </>
  )
}


export default App
