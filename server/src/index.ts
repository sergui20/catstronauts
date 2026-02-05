import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema";

// For mocking data
import { addMocksToSchema } from "@graphql-tools/mock";
import { makeExecutableSchema } from "@graphql-tools/schema";
const mocks = {
    /**
     * With mocks enabled, Apollo Server always returns exactly two entries for every list field.
     * To get more entries at a time, let's say 6, we'll add a Query.tracksForHome to our mocks
     * object and return an Array of that given length like so: [...new Array(6)].
     */
    Query: () => ({
        tracksForHome: () => [...new Array(6)],
    }),
    Track: () => ({
        id: () => "track_01",
        title: () => "Astro Kitty, Space Explorer",
        author: () => {
        return {
            name: "Grumpy Cat",
            photo:
            "https://res.cloudinary.com/apollographql/image/upload/v1730818804/odyssey/lift-off-api/catstrophysicist_bqfh9n_j0amow.jpg",
        };
        },
        thumbnail: () =>
        "https://res.cloudinary.com/apollographql/image/upload/v1730818804/odyssey/lift-off-api/nebula_cat_djkt9r_nzifdj.jpg",
        length: () => 1210,
        modulesCount: () => 6,
    }),
};

async function startApolloServer() {
  const server = new ApolloServer({
        schema: addMocksToSchema({
            schema: makeExecutableSchema({ typeDefs }),
            mocks
        }),
  });
  const { url } = await startStandaloneServer(server);
    console.log(`
        🚀  Server is running!
        📭  Query at ${url}
    `);
}

startApolloServer();
