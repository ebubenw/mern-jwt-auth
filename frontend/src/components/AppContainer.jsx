import useAuth from "../hooks/useAuth";
import { Center } from "@chakra-ui/react";
import { Spinner } from "@chakra-ui/react";
import { Box } from "@chakra-ui/react";
import UserMenu from "./UserMenu";
import { Navigate, Outlet } from "react-router-dom";

const AppContainer = () => {
  const { user, isLoading } = useAuth();

  return (
    <>
      {isLoading ? (
        <Center w="100vw" h="90vh" flexDir="column">
          <Spinner mb={4} />
        </Center>
      ) : user ? (
        <Box p={4} minH="100vh">
          <UserMenu />
          <Outlet />
        </Box>
      ) : (
        <Navigate
          to="/login"
          replace
          state={{ redirectUrl: window.location.pathname }}
        />
      )}
    </>
  );
};

export default AppContainer;
