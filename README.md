# Playwright number truncated issue reproduction

Prerequisites
- pnpm

```sh
# Install dependencies
pnpm i

# Run application
pnpm dev
```
In parallel
```sh
pnpm e2e:test
# Success (locally + without tsc transpilation)

pnpm e2e:build
pnpm e2e:test-built
# Success (locally + with tsc)
```

Problem with running tests in the Docker container
```sh
docker buildx build -f DockerfilePlaywright -t e2e --progress=plain . \
  && docker run --rm --name=e2e -it -e BASE_URL=http://host.docker.internal:3000/ e2e
```

> Error: expect(locator).toContainText(expected) failed
>
>    Locator: getByTestId('totalAmount')
>    Expected string: "76.25"
>    Received string: "76"
>    Timeout: 5000ms
