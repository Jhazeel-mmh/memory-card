# Memory Card

A Pokémon memory game built with React. Click every card exactly once: the cards shuffle after each click, and if you pick one you have already clicked, you lose.

**Play it:** https://memory-card-two-zeta.vercel.app

## How it works

- Pokémon are fetched from the [PokéAPI](https://pokeapi.co/) on load. All requests run in parallel with `Promise.all`, and any that fail are skipped.
- **Three difficulty levels:** easy (3 cards), medium (5) and hard (8).
- A new random set of cards is drawn after every correct click.
- The **best score** is kept separately for each difficulty.
- A win/lose screen lets you play again or go back to the menu.

## What I practiced

- `useState` and `useEffect`, including fetching data when the component mounts
- Lifting state up and passing callbacks between components (`App` → `GenerateCards` → `PokemonCard`)
- Conditional rendering for the menu, game and end screens
- Styling with Tailwind CSS v4

## Run it locally

```bash
git clone https://github.com/Jhazeel-mmh/memory-card.git
cd memory-card
npm install
npm run dev
```

Built with React 19, Vite and Tailwind CSS. A project from [The Odin Project](https://www.theodinproject.com/lessons/node-path-react-new-memory-card).
