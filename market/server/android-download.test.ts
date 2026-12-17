import assert from "node:assert/strict";
import { test } from "node:test";
import { androidDownload } from "./android-download.ts";

const asset = (name: string, size = 1_200_000) => ({
	name,
	size,
	url: `https://github.com/itsKyze/KyzeDeck/releases/download/v0.3.8/${name}`,
});

test("accepts a published companion APK with or without a version suffix", () => {
	for (const name of ["KyzeDeck-Companion.apk", "KyzeDeck-Companion-0.2.3.apk", "KyzeDeck_Companion_0.2.3_release.apk", "KyzeDeck-Companion-release.apk"]) {
		const apk = asset(name);
		assert.equal(androidDownload([asset("KyzeDeck_0.3.8_x64-setup.exe"), apk]), apk);
	}
});

test("does not offer debug, unsigned, beta, empty or unrelated assets", () => {
	assert.equal(androidDownload([
		asset("KyzeDeck-Companion-0.2.3-debug.apk"),
		asset("KyzeDeck-Companion-release-unsigned.apk"),
		asset("KyzeDeck-Companion-0.2.3-beta.1.apk"),
		asset("KyzeDeck-Companion.apk", 0),
		asset("KyzeDeck-Companion.apk.sig"),
		asset("some-other-app.apk"),
	]), null);
});
