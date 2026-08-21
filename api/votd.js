export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://feeds.youversionapi.com/v1/verse_of_the_day.json",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "application/json"
        }
      }
    );

    const data = await response.json();

    res.status(200).json({
      reference: data.verse.reference,
      text: data.verse.text
    });

  } catch (error) {
    res.status(500).json({
      reference: "Verse unavailable",
      text: "Proxy could not reach YouVersion."
    });
  }
}
