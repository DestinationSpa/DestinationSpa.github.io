import type { Content } from "../types";
import { SectionTitle } from "./common";

/** Section « Horaires & Contacts » (#infos). */
export function InfosSection({ infos }: { infos: Content["infos"] }) {
  const { phone, email, address, postcode, city, mapsUrl, socials } = infos.contacts;
  return (
    <section id="infos">
      <a href="#infos">
        <SectionTitle level={3} title={infos.title} backTo="" />
      </a>
      <table>
        <tbody>
          {Object.entries(infos.hours).map(([day, hours]) => (
            <tr key={day}>
              <th>{day}</th>
              <td>{hours ? `${hours[0]} à ${hours[1]}` : <span>fermé</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <address>
        <ul>
          <li>
            <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
          </li>
          <li>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
          <li>
            <a href={mapsUrl}>
              <pre>
                <code>{`${address}\n${postcode} ${city}`}</code>
              </pre>
            </a>
          </li>
          <li>
            <ul className="socials">
              {Object.entries(socials).map(([name, url]) => (
                <li key={name}>
                  <a href={url}>
                    <img src={`/icons/${name}.svg`} alt={`page ${name}`} />
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </address>
    </section>
  );
}
