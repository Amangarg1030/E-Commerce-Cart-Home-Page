import Product from '../components/Product'


const Home = ({post,posts}) => {

  return (
    <div className='grid grid-cols-4 max-w-[1160px] mx-auto gap-x-2'>
      {posts.length>0 ? (posts.map((post)=>{
         return <Product post={post} key={post.id} />
      }))
      : (<div className='flex items-center justify-center'> no post found </div> )
       }
    </div>
  )
}

export default Home
