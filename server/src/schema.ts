import gql from "graphql-tag";


export const typeDefs = gql`
    type Query {
        "get tracks array for the homepage grid"
        tracksForHome: [Track!]!
    }

    # Schema definitions go here

    "A track is a group of Modules that teaches about a specific topic"
    type Track {
        id: ID!
        "the track's title"
        title: String!
        "the track's main author"
        author: Author!
        "the track's main illustration to display in track card or track page detail"
        thumbnail: String
        "the track's approximate length to complete, in minutes"
        length: Int
        "the number of modules this track contains"
        modulesCount: Int
    }

    "Author of a complete Track or a Module"
    type Author {
        id: ID!
        "Author's first and last name"
        name: String!
        "Author's profile picture url"
        photo: String
    }
`;
