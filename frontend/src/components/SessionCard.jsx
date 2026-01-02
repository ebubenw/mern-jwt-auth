import { Button, Flex } from "@chakra-ui/react";
import { Box } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import useDeleteSession from "../hooks/useDeleteSession";

const SessionCard = ({ session }) => {
  const { _id, userAgent, createdAt, isCurrent } = session;

  const { deleteSession, isPending } = useDeleteSession(_id);

  return (
    <>
      <Flex p={3} borderWidth="1px" borderRadius="md">
        <Box flex={1}>
          <Text fontWeight="bold" fontSize="sm" mb={1}>
            {new Date(createdAt).toLocaleString("en-US")}
            {isCurrent && "Current session"}
          </Text>
          <Text color="gray.500" fontSize="xs">
            {userAgent}
          </Text>
        </Box>
        {!isCurrent && (
          <Button
            size="sm"
            variant="ghost"
            ml={4}
            alignSelf="center"
            fontSize="xl"
            color="red.400"
            title="Delete Sessions"
            onClick={deleteSession}
            isLoading={isPending}
          >
            &times
          </Button>
        )}
      </Flex>
    </>
  );
};

export default SessionCard;
