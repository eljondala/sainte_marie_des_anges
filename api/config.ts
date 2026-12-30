import type { IncomingMessage, ServerResponse } from "node:http";
import { githubRepository } from "../lib/admin-auth";

export default function handler(
  _request: IncomingMessage,
  response: ServerResponse,
) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const siteUrlValue = process.env.CMS_SITE_URL;

  if (!clientId || !siteUrlValue) {
    response.statusCode = 503;
    response.setHeader("Cache-Control", "no-store");
    response.end("The CMS GitHub OAuth app is not configured.");
    return;
  }

  const siteUrl = new URL(siteUrlValue);
  if (
    (siteUrl.protocol !== "https:" && siteUrl.hostname !== "localhost") ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash
  ) {
    response.statusCode = 500;
    response.setHeader("Cache-Control", "no-store");
    response.end("CMS_SITE_URL must be an HTTPS origin without a path.");
    return;
  }

  const yaml = `backend:
  name: github
  repo: ${JSON.stringify(githubRepository)}
  branch: main
  base_url: ${JSON.stringify(`${siteUrl.origin}/api`)}
  auth_endpoint: auth
  auth_scope: offline_access
  app_id: ${JSON.stringify(clientId)}
publish_mode: editorial_workflow
media_folder: public/uploads
public_folder: /uploads
collections:
  - name: pages
    label: Contenus du site
    files:
      - name: site
        label: Identité, navigation et pied de page
        file: content/site.json
        fields:
          - { label: Métadonnées, name: metadata, widget: object, fields: [{ label: Titre du site, name: title, widget: string }, { label: Description, name: description, widget: text }, { label: Devise, name: motto, widget: string }] }
          - label: Identité visuelle
            name: brand
            widget: object
            fields:
              - { label: Nom, name: name, widget: string }
              - { label: Sous-titre, name: subtitle, widget: string }
              - { label: Logo, name: logo, widget: image }
              - { label: Texte alternatif du logo, name: logoAlt, widget: string }
              - { label: Bandeau supérieur, name: topline, widget: string }
              - { label: Bouton de contact, name: contactButton, widget: string }
          - label: Menu de navigation
            name: navigation
            widget: list
            summary: "{{fields.label}}"
            fields:
              - { label: Intitulé, name: label, widget: string }
              - label: Colonnes
                name: columns
                widget: object
                fields:
                  - label: Colonne de gauche
                    name: left
                    widget: list
                    fields:
                      - { label: Titre, name: title, widget: string }
                      - label: Liens
                        name: links
                        widget: list
                        fields:
                          - { label: Texte, name: label, widget: string }
                          - { label: Destination, name: href, widget: string }
                  - label: Colonne de droite
                    name: right
                    widget: list
                    fields:
                      - { label: Titre, name: title, widget: string }
                      - label: Liens
                        name: links
                        widget: list
                        fields:
                          - { label: Texte, name: label, widget: string }
                          - { label: Destination, name: href, widget: string }
          - label: Pied de page
            name: footer
            widget: object
            fields:
              - { label: Nom de la Province, name: province, widget: string }
              - { label: Sous-titre, name: subtitle, widget: string }
              - { label: Devise, name: motto, widget: string }
              - { label: Titre de l’adresse, name: curiaTitle, widget: string }
              - { label: Adresse, name: address, widget: list }
              - { label: Titre des contacts, name: contactTitle, widget: string }
              - { label: Courriel, name: email, widget: string }
              - { label: Téléphone, name: phone, widget: string }
              - label: Liens des réseaux et du site
                name: social
                widget: object
                fields:
                  - { label: Facebook, name: facebook, widget: string }
                  - { label: Instagram, name: instagram, widget: string }
                  - { label: YouTube, name: youtube, widget: string }
                  - { label: TikTok, name: tiktok, widget: string }
                  - { label: X, name: x, widget: string }
                  - { label: WhatsApp, name: whatsapp, widget: string }
                  - { label: Site officiel, name: website, widget: string }
              - { label: Texte du lien du site, name: websiteLabel, widget: string }
              - { label: Copyright, name: copyright, widget: string }
      - name: home
        label: Accueil
        file: content/home.json
        fields:
          - label: En-tête principal
            name: hero
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Texte, name: body, widget: text }
              - { label: Bouton de présentation, name: discover, widget: string }
              - { label: Bouton de contact, name: contact, widget: string }
          - label: Présentation
            name: about
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Paragraphes, name: paragraphs, widget: list }
          - label: Présence sur la page d’accueil
            name: presence
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - { label: Description des fraternités, name: fraternitiesDescription, widget: text }
              - { label: Description des paroisses, name: parishesDescription, widget: text }
              - { label: Titre de la liste des fraternités, name: fraternitiesListTitle, widget: string }
              - { label: Description de la liste des fraternités, name: fraternitiesListDescription, widget: text }
              - { label: Titre de la liste des paroisses, name: parishesListTitle, widget: string }
              - { label: Description de la liste des paroisses, name: parishesListDescription, widget: text }
          - label: Message du Ministre provincial
            name: provincialMessage
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Texte, name: body, widget: text }
          - label: Vocations
            name: vocation
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Texte, name: body, widget: text }
              - { label: Bouton, name: contact, widget: string }
              - { label: Objet du courriel, name: subject, widget: string }
          - label: Formation
            name: formation
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - label: Étapes
                name: stages
                widget: list
                fields:
                  - { label: Étape, name: step, widget: string }
                  - { label: Libellé, name: label, widget: string }
          - label: Commissions
            name: commissions
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - { label: Titre de la liste, name: listTitle, widget: string }
              - label: Commissions
                name: items
                widget: list
                summary: "{{fields.title}}"
                fields:
                  - { label: Numéro, name: number, widget: string }
                  - { label: Nom, name: title, widget: string }
                  - { label: Description, name: description, widget: text }
          - label: Projets
            name: projects
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - label: Projets
                name: items
                widget: list
                fields:
                  - { label: Nom, name: title, widget: string }
                  - { label: Description, name: description, widget: text }
          - label: Documents
            name: documents
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - { label: Bouton de demande, name: contact, widget: string }
          - label: Actualités sur l’accueil
            name: news
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - { label: Titre sans actualité, name: emptyTitle, widget: string }
              - { label: Message sans actualité, name: emptyDescription, widget: text }
          - label: Appel aux dons
            name: donation
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Texte, name: description, widget: text }
              - { label: Bouton, name: button, widget: string }
          - label: Contact
            name: contact
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Titre des services numériques, name: servicesTitle, widget: string }
              - { label: Description des services numériques, name: servicesDescription, widget: text }
              - { label: Titre du formulaire, name: formTitle, widget: string }
              - label: Libellés du formulaire
                name: form
                widget: object
                fields:
                  - { label: Nom, name: name, widget: string }
                  - { label: Courriel, name: email, widget: string }
                  - { label: Objet, name: subject, widget: string }
                  - { label: Message, name: message, widget: string }
                  - { label: Bouton, name: submit, widget: string }
                  - { label: Aide, name: notice, widget: text }
      - name: presence
        label: Présence
        file: content/presence.json
        fields:
          - label: Métadonnées
            name: metadata
            widget: object
            fields:
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
          - label: En-tête
            name: page
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Texte, name: description, widget: text }
          - label: Chiffres clés
            name: statistics
            widget: list
            fields:
              - { label: Nombre, name: value, widget: string }
              - { label: Libellé, name: label, widget: string }
              - { label: Description, name: description, widget: text }
          - label: Fraternités
            name: fraternities
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Liste, name: items, widget: list }
          - label: Paroisses
            name: parishes
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Liste, name: items, widget: list }
          - label: Présentation des frères
            name: brothers
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Paragraphes, name: paragraphs, widget: list }
              - { label: Bouton, name: contact, widget: string }
      - name: dons
        label: Dons
        file: content/dons.json
        fields:
          - label: Métadonnées
            name: metadata
            widget: object
            fields:
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
          - label: En-tête
            name: hero
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Texte, name: description, widget: text }
          - label: Projet
            name: project
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Libellé du numéro, name: numberLabel, widget: string }
              - { label: Numéro, name: number, widget: string }
              - { label: Instructions, name: formInstruction, widget: text }
              - { label: Courriel du projet, name: email, widget: string }
              - { label: Personne de contact, name: contact, widget: string }
              - { label: Avis, name: notice, widget: text }
              - { label: Bouton de contact, name: contactButton, widget: string }
          - label: Coordonnées bancaires
            name: bank
            widget: object
            fields:
              - { label: Titre, name: title, widget: string }
              - { label: Libellé banque, name: bankLabel, widget: string }
              - { label: Banque, name: bank, widget: string }
              - { label: Libellé titulaire, name: holderLabel, widget: string }
              - { label: Titulaire, name: holder, widget: string }
              - { label: Libellé du compte, name: accountLabel, widget: string }
              - { label: Numéro de compte, name: account, widget: string }
              - { label: Libellé SWIFT, name: swiftLabel, widget: string }
              - { label: SWIFT, name: swift, widget: string }
              - { label: Libellé IBAN, name: ibanLabel, widget: string }
              - { label: IBAN, name: iban, widget: string }
              - { label: Libellé adresse banque, name: bankAddressLabel, widget: string }
              - { label: Adresse de la banque, name: bankAddress, widget: list }
              - { label: Libellé téléphone, name: bankPhoneLabel, widget: string }
              - { label: Téléphone, name: bankPhone, widget: string }
              - { label: Lien téléphone, name: bankPhoneHref, widget: string }
              - { label: Libellé fax, name: faxLabel, widget: string }
              - { label: Fax, name: fax, widget: string }
              - { label: Libellé adresse titulaire, name: holderAddressLabel, widget: string }
              - { label: Adresse du titulaire, name: holderAddress, widget: list }
      - name: actualites
        label: Actualités
        file: content/actualites.json
        fields:
          - label: En-tête de la page
            name: page
            widget: object
            fields:
              - { label: Sur-titre, name: eyebrow, widget: string }
              - { label: Titre, name: title, widget: string }
              - { label: Description, name: description, widget: text }
              - { label: Titre sans actualité, name: emptyTitle, widget: string }
              - { label: Texte sans actualité, name: emptyDescription, widget: text }
          - label: Articles
            name: articles
            widget: list
            summary: "{{fields.title}} — {{fields.date}}"
            fields:
              - { label: Titre, name: title, widget: string }
              - { label: Date, name: date, widget: datetime, date_format: "YYYY-MM-DD", time_format: false }
              - { label: Résumé, name: summary, widget: text }
              - { label: Texte, name: body, widget: text, required: false }
              - { label: Image, name: image, widget: image, required: false }
      - name: documents
        label: Documents officiels
        file: content/documents.json
        fields:
          - label: Documents
            name: documents
            widget: list
            summary: "{{fields.title}}"
            fields:
              - { label: Titre, name: title, widget: string }
              - label: Fichier
                name: file
                widget: file
                required: false
                media_folder: /public/documents
                public_folder: /documents
                choose_url: false
`;

  response.statusCode = 200;
  response.setHeader("Content-Type", "text/yaml; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.end(yaml);
}
