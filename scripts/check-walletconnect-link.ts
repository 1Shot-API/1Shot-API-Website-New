import {
  readWalletConnectLaunch,
  walletConnectPairingUri,
} from "../app/walletconnect/link.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(message);
    process.exitCode = 1;
  }
}

const pairing =
  "wc:abc@2?relay-protocol=irn&symKey=deadbeef";

const encoded = readWalletConnectLaunch(
  `?uri=${encodeURIComponent(pairing)}`,
);
assert(encoded.kind === "pair", "encoded uri should pair");
assert(
  encoded.kind === "pair" && encoded.uri === pairing,
  "encoded uri should decode to the wc pairing URI",
);

const plain = readWalletConnectLaunch(`?uri=${encodeURIComponent(pairing)}`);
assert(
  plain.kind === "pair" && walletConnectPairingUri(plain.uri) === pairing,
  "a full uri with symKey should pair",
);

const incomplete = readWalletConnectLaunch(
  `?uri=${encodeURIComponent("wc:00e46b69-d0cc-4b3e-b6a2-cee442f97188@2")}`,
);
assert(incomplete.kind === "none", "an incomplete foreground URI should be ignored");

const request = readWalletConnectLaunch(
  "?requestId=7&sessionTopic=topic-1",
);
assert(request.kind === "request", "requestId and sessionTopic should open a request");
assert(
  request.kind === "request" &&
    request.requestId === 7 &&
    request.sessionTopic === "topic-1",
  "request link should keep the id and topic",
);

const requestFirst = readWalletConnectLaunch(
  `?requestId=3&sessionTopic=topic-2&uri=${encodeURIComponent(pairing)}`,
);
assert(
  requestFirst.kind === "request" && requestFirst.requestId === 3,
  "a request link should win over a pairing uri",
);

assert(readWalletConnectLaunch("").kind === "none", "an empty launch should be none");

const notWc = readWalletConnectLaunch("?uri=https%3A%2F%2Fexample.com");
assert(notWc.kind === "invalid", "a non-wc uri should be invalid");

const fromHash = readWalletConnectLaunch(
  "",
  `#uri=${encodeURIComponent(pairing)}`,
);
assert(fromHash.kind === "pair", "a hash uri with symKey should pair");

if (process.exitCode === 1) {
  console.error("WalletConnect link check failed.");
  process.exit(1);
}

console.log("WalletConnect link checks OK.");
