import React from "react";
import { Link } from "react-router";
import { ShoppingBag } from "lucide-react";
import {
  Heading,
  Text,
  Box,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  Spacer
} from "@chakra-ui/react";
function Login() {
  return (
    <Box className="flex justify-center text-center mt-10 p-5">
      <Box
        maxW="md"
        boxShadow="2xl"
        p={8}
        mt={5}
        rounded="xl"
        bg="white"
      >
        <Box className="flex items-center justify-center mb-3">
          <ShoppingBag className="w-10 h-10 text-blue-600 mr-2" />
          <Text className="text-3xl font-bold text-green-500">ShopNexus</Text>
        </Box>
        <Text fontSize="30px" fontWeight="800" fontFamily="system-ui">
         Sign in to your account
        </Text>

        <Text fontSize="md" className="text-red-600">
          Or <Link to="/register">create a new account</Link>
        </Text>

        <Box mt={5}>
          <FormControl>

            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Email address</FormLabel>
            <Input type="email" />

            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Password</FormLabel>
            <Input type="text" />

             <Button
             w="100%"
            mt={4}
            colorScheme='teal'
            type='submit'
          >
            Submit
          </Button>
          </FormControl>
          <p className="mt-6 text-center text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
            Sign up
          </Link>
        </p>
        </Box>
      </Box>
    </Box>
  );
}

export default Login;
