# Dog Yelp v5

[![make.fun](https://img.shields.io/badge/make.fun-u--azazex--your--dog--s--one--line--yelp--review--of--living--592dbbde-blue)](https://make.fun/competitions/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![repo](https://img.shields.io/badge/repo-dog--yelp--v5-black)](https://github.com/hioraeriska/dog-yelp-v5)

A one-line Yelp review of living with Dave, written by his dog.

Dave grinds his coffee beans at 6:17 every morning. From floor level that
grinder sounds like a squirrel being ground alive, so the dog barks until
the screaming stops — then Dave calmly drinks it. Two stars: the security
in this house is one dog, and he is doing his best.

`main.ts` writes the review (152 characters, under the 199 cap) to
`entry.txt` in `MAKEFUN_OUTPUT_DIR` (fallback `/output`). Deterministic:
same output on every run, no network, no secrets.

Run: `node main.ts`
