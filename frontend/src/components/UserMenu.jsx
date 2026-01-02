import { Avatar, Menu, MenuButton, MenuList } from "@chakra-ui/react";
import { MenuItem } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { logOut } from "../lib/api";
import { useMutation } from "@tanstack/react-query";
import queryClient from "../config/queryClient";

const UserMenu = () => {
  const navigate = useNavigate();
  const { mutate: signOut } = useMutation({
    mutationFn: logOut,
    onSettled: () => {
      queryClient.clear();
      navigate("/login", { replace: true });
    },
  });
  return (
    <>
      <Menu isLazy placement="right-start">
        <MenuButton position="absolute" left="1.5rem" bottom="1.5rem">
          <Avatar src="#" />
        </MenuButton>
        <MenuList>
          <MenuItem onClick={() => navigate("/")}>Profile</MenuItem>
          <MenuItem onClick={() => navigate("/settings")}>Settings</MenuItem>
          <MenuItem onClick={signOut}>Log out</MenuItem>
        </MenuList>
      </Menu>
    </>
  );
};

export default UserMenu;
