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
function Register() {
  return (
    <Box className="flex justify-center text-center p-2">
      <Box
        maxW="md"
        boxShadow="2xl"
        p={8}
        mt={5}
        rounded="xl"
        bg="white"
      >
        <Text fontSize="30px" fontWeight="800" fontFamily="system-ui">
          Create Your Account
        </Text>

        <Text fontSize="md" className="text-red-600">
          Or <Link to="/login">sign in to existing account</Link>
        </Text>

        <Box mt={5}>
          <FormControl>
            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Full Name</FormLabel>
            <Input type="text" placeholder="Enter Name" />

            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Email address</FormLabel>
            <Input type="email" />

            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Password</FormLabel>
            <Input type="text" />

            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Role</FormLabel>
            <Input type="text" />

            <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Profile Pic</FormLabel>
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
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Sign in
          </Link>
        </p>
        </Box>
      </Box>
    </Box>
  );
}

export default Register;
