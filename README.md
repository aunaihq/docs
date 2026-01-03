# SQFT Exchange Documentation

Official documentation for SQFT Exchange - a digital real estate investment platform providing accessible and transparent investment opportunities in income-generating properties.

## About SQFT Exchange

SQFT Exchange makes real estate investment accessible to everyone with:

- **Low Minimum Investment:** Start with just $100
- **Fractional Ownership:** Own shares of premium properties
- **Transparent Returns:** 5-12% annual dividend yields
- **Rewards Program:** Up to 3% cashback on investments
- **Professional Management:** Fully managed properties

## Documentation Structure

This repository contains:

- Platform guides and getting started information
- Investment overview and strategies
- Property portfolio and market analysis
- Feature documentation (mobile app, web dashboard)
- API reference for developers

**[View the live documentation](https://docs.sqft.exchange)**

## Development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint) to preview your documentation changes locally. To install, use the following command:

```
npm i -g mint
```

Run the following command at the root of your documentation, where your `docs.json` is located:

```
mint dev
```

View your local preview at `http://localhost:3000`.

## Publishing changes

Install our GitHub app from your [dashboard](https://dashboard.mintlify.com/settings/organization/github-app) to propagate changes from your repo to your deployment. Changes are deployed to production automatically after pushing to the default branch.

## Need help?

### Troubleshooting

- If your dev environment isn't running: Run `mint update` to ensure you have the most recent version of the CLI.
- If a page loads as a 404: Make sure you are running in a folder with a valid `docs.json`.

### Resources
- [Mintlify documentation](https://mintlify.com/docs)
