# Letter Helper

Take a photo of an official letter and get three answers in plain English or German: **what they want, by when, and what to do next**. Every answer is marked in the letter's own text, so you can check it instead of trusting it.

Built for the AWS "Amplify Your Ideas" challenge.

## How it works

1. The browser shrinks the photo, which also removes hidden data such as the location.
2. Amazon Nova 2 Lite copies the text of the letter word for word.
3. Our code splits that text into numbered sentences.
4. Claude Haiku 4.5 explains the letter and names the sentences behind each answer.
5. Our code checks the answers. A date must be printed in the sentences named for it, and an amount must appear in the letter. Anything that fails is shown as "not found in the letter", and a date that fails isn't shown at all.

If a deadline has to be worked out ("within one month of notification"), the app explains the rule and doesn't calculate a date.

The AI can still make mistakes, for example by misreading a digit in the photo. The original picture stays next to the text for comparison. The app doesn't give legal advice.

## Privacy and cost

- Photos, letters and answers aren't stored. Both models run on Amazon Bedrock through EU-only inference profiles.
- The database holds only today's usage counters. Visitors are counted by a hash with a random daily salt, and older counters are deleted at the next reading.
- Each visitor can read 5 letters a day, and everyone together 50. The three made-up letters have saved answers, so they cost nothing.

## Run it locally

You need Node 24, Docker, a recent AWS CLI with `aws amplifygen3`, and AWS credentials that may call Bedrock.

```bash
npm install
echo "BEDROCK_REGION=eu-west-1" > .env.local
aws amplifygen3 local run
```

Reading your own photo calls Bedrock and costs about one cent.

| Command | What it does |
| --- | --- |
| `npm run lint`, `npm run typecheck` | Static checks |
| `npm test` | Unit tests |
| `npm run test:backend` | Tests the daily limits against the running local backend, and resets its counters |
| `npm run samples` | Creates the saved answers again (calls Bedrock) |

The saved answers in `data/samples` came from the same models. A few words were then corrected by hand, so check them again after running `npm run samples`.

## Built with

Next.js, AWS Amplify (hosting and Postgres), Amazon Bedrock and the AI SDK. The app was developed with Claude Code and the `aws-amplify` skill from the Agent Toolkit for AWS.

## License

[MIT](LICENSE)
