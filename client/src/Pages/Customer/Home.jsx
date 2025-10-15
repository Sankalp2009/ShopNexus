
// import React from 'react'
// import {Link} from "react-router"
// import { Button } from '@chakra-ui/react'
// import { ShoppingBag, TrendingUp, Shield, Truck } from 'lucide-react';

// function Home() {
  
//   return (
//     <>
//     <div className="min-h-screen bg-gray-50">
//       <section className="bg-gradient-to-r from-blue-200 to-blue-800 text-white py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <h1 className="text-5xl font-bold mb-6">Welcome to ShopNexus</h1>
//             <p className="text-xl mb-8 text-blue-100">
//               Discover amazing products at unbeatable prices
//             </p>
//             <Link to="/products">
//               <Button color="white" variant="outlined" size="large">
//                 Shop Now
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </section>


//     </div>
//     </>
//   )
// }

// export default Home

// import React from "react";
// import { Link } from "react-router";
// import {
//   Box,
//   Flex,
//   Button,
//   Heading,
//   Text,
//   Container
// } from "@chakra-ui/react";
// import { ShoppingBag } from "lucide-react";

// function Home() {

//   return (

//     <Box className="min-h-screen bg-gray-50">
//       <Box className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-20">
//         <Box className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* //   HERO SECTION */}
//       <Box  maxW="7xl" py={{ base: 16, md: 24 }}>
//        <Flex
//           align="center"
//           justify="center"
//           direction="column"
//           textAlign="center"
//           gap={6}
//         >
//           <Heading
//             as="h1"
//             size="2xl"
//             className="text-gray-800 font-extrabold tracking-tight"
//           >
//             Welcome to <span className="text-blue-600">ShopNexus</span>
//            </Heading>
//           <Text
//             fontSize="xl"
//             className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
//           >
//             Discover amazing products at unbeatable prices. Shop confidently and
//             enjoy fast delivery with trusted quality.
//           </Text>

//           <Flex gap={4} className="mt-6">
//             <Link to="/products">
//               <Button
//                 colorScheme="blue"
//                 size="lg"
//                 className="hover:scale-105 transition-transform"
//               >
//                 Shop Now
//               </Button>
//             </Link>
//           </Flex>
//         </Flex>
//       </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// export default Home;

import React, {useCallback} from "react";
import { Link } from "react-router"; // ✅ FIXED: should be 'react-router-dom' not 'react-router'
import {
  Box,
  Flex,
  Button,
  Heading,
  Text,
  Container,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { ACTION_TYPE } from "../../Redux/Product_Reducer/action.jsx";
import ProductCard from '../../Component/ProductCard.jsx'
function Home() {

   const dispatch = useDispatch();
  const { data, IsLoading } = useSelector((state) => ({
    data: state.Product?.data,
    IsLoading: state.Product?.IsLoading,
  }));

  const LoadData = useCallback(async () => {
    try {
      dispatch({ type: ACTION_TYPE.GET_REQUEST });
      const res = await fetch("http://127.0.0.1:8080/api/v1/Products");
      const resData = await res.json();
      console.log(resData?.data)
      dispatch({ type: ACTION_TYPE.GET_SUCCESS, payload: resData?.data });
    } catch (error) {
      console.error(error);
      dispatch({ type: ACTION_TYPE.GET_FAILURE, payload: error });
    }
  },[]) 

  React.useEffect(() => {
    LoadData();
  }, [LoadData]);

  if (IsLoading) return <h1>Loading...</h1>;
  return (
    <Box minH="100vh" bg="gray.50">
      {/* HERO SECTION */}
      <Box
        bgGradient="linear(to-r, blue.400, blue.600)"
        color="white"
        py={20}
      >
        <Container maxW="7xl" px={{ base: 4, md: 8 }}>
          <Flex
            align="center"
            justify="center"
            direction="column"
            textAlign="center"
            gap={6}
          >
            <Heading
              as="h1"
              size="2xl"
              fontWeight="extrabold"
              lineHeight="shorter"
              className="text-gray-300 font-extrabold tracking-tight"
            >
              Welcome to <Box as="span" className="text-shadow-blue-700">ShopNexus</Box>
            </Heading>

            <Text fontSize="xl" color="blue.50" maxW="2xl" mx="auto">
              Discover amazing products at unbeatable prices. Shop confidently
              and enjoy fast delivery with trusted quality.
            </Text>

            <Flex gap={4} mt={6}>
              <Link to="/products">
                <Button
                  colorScheme="whiteAlpha"
                  size="lg"
                  _hover={{ transform: "scale(1.05)", bg: "whiteAlpha.300" }}
                  transition="0.3s"
                >
                  Shop Now
                </Button>
              </Link>
            </Flex>
          </Flex>
        </Container>
      </Box>

      <Box className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Box className="flex justify-between items-center mb-8">
          <Heading className="text-xl font-bold text-gray-900">Featured Products</Heading>
          <Link to="/products" className="text-primary-600 hover:text-primary-700 font-medium">
            View All
          </Link>
        </Box>

        <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data && data?.map((el) => (
          <Box key={el._id}>
            <ProductCard product={el} />
          </Box>
        ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Home;
