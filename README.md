# Litestream mallipohja Bun sqlite ajurin ja Sveltekitin kanssa

Litestream yhdessä Bun sqlite ajurin kanssa on helppo ja nopea tietokantaratkaisu pienille ja keskisuurille projekteille.

Tässä mallipohjassa litestream toimii samassa Docker kontissa sqliten kanssa ja striimaa tietokantaan tulevat muutokset S3 tyyliseen varastoon. Tarvittaessa litestream voi palauttaa tietokannan tästä datasta.

## Aloitus

1. Kokeile onko bun asennettu jo valmiiksi koneelle: `bun -v`. Tarvittaessa asenna se
2. Lataa riippuvuudet: `bun install`
3. Lisää ympäristömuuttujat *.env.example* tiedoston mukaan

## Käyttö

voit käyttää joko kehitysympäristöä `bun run -b dev` tai dockerin kanssa `docker compose up --build`. Litestream on käytössä vain docker ympäristössä.