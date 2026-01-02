import { Flex } from "@chakra-ui/react";
import {
  Box,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Button,
  Heading,
  Text,
  Link as ChakraLink,
  Container,
  Alert,
  AlertIcon,
  VStack,
} from "@chakra-ui/react";
import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../lib/api";
import ResetPasswordForm from "../components/ResetPasswordForm";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");
  const exp = Number(searchParams.get("exp"));
  const now = Date.now();
  const linkIsValid = code && exp && exp > now;
  return (
    <>
      <Flex minH="100vh" justify="center">
        <Container mx="auto" maxW="md" py={12} px={6} textAlign="center">
          {linkIsValid ? (
            <ResetPasswordForm code={code} />
          ) : (
            <VStack align="center" spacing={6}>
              <Alert status="error" w="fit-content" borderRadius={12}>
                <AlertIcon />
                Invalid link
              </Alert>
              <Text color="gray.400">The link is invalid</Text>
              <ChakraLink as={Link} to="/password/forgot" replace>
                Request a new link
              </ChakraLink>
            </VStack>
          )}
        </Container>
      </Flex>
    </>
  );
};

export default ResetPassword;
