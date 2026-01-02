import React from "react";
import useSessions from "../hooks/useSessions";
import { Container, Heading, Spinner } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { VStack } from "@chakra-ui/react";
import SessionCard from "../components/SessionCard";

const Settings = () => {
  const { sessions, isError, isPending, isSuccess } = useSessions();

  return (
    <>
      <Container mb={16}>
        <Heading my={6}>My Sessions</Heading>
        {isPending && <Spinner />}
        {isError && <Text color="red.400">Failed to get sessions</Text>}
        {isSuccess && (
          <VStack spacing={3} align="flex-start">
            {sessions.map((session) => (
              <SessionCard key={session._id} session={session}></SessionCard>
            ))}
          </VStack>
        )}
      </Container>
    </>
  );
};

export default Settings;
