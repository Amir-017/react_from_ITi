import axios from "axios";
import { useEffect, useState } from "react";

export const ProductGraphql = () => {
    const [data, setData] = useState([]);
    const query = `
    query{
  products{
    name
    price
    userId{
      name
      age
      email
      id
    }
  }
}
`
    const getData = async () => {
        const response = await axios.post("http://localhost:3000/graphql", {
            query: query
        })
        setData(response.data.data.products)
    }

    const postData = async () => {
        const response = await axios.post("http://localhost:3000/graphql", {
            query: `
          mutation{
  removeProduct(id:"6b2fa1b7243dd29be2c46289"){
    name
    price
    userId{
      id
      name
      email
      age
    }
  }
}
 `
        })
        console.log(response.data.data?.removeProduct)
    }
    useEffect(() => {
        getData()

    }, [])
    // console.log(data)
    return (
        <div className="">
            <div>ProductGraphql</div>
            <button onClick={postData}>removeproduct</button>
        </div>

    )
}