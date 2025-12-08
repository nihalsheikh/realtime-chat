// Generate Username

import { nanoid } from "nanoid";

// const
const ANIMALS = [
	"anaconda",
	"spider",
	"hawk",
	"wolf",
	"bear",
	"phoenix",
	"shark",
	"crocodile",
	"otter",
	"beluga",
	"komodo",
];

const generateUsername = () => {
	const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];

	// return a custom username. This will be generated each time a user makes a chat room
	return `anonymous-${word}-${nanoid(5)}`;
};

export default generateUsername;
