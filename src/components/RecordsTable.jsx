import { personal_records } from "../utils/stats";

export default function RecordsTable({ sets }) {
  const records = personal_records(sets);

  if (records.length === 0) return null;

  return (
    <div className="card records">
      <h2>Personal records</h2>
      <table>
        <thead>
          <tr>
            <th>Exercise</th>
            <th>Best weight</th>
            <th>Est. 1RM</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.exercise}>
              <td className="ex">{r.exercise}</td>
              <td className="pr">{r.weight}kg</td>
              <td>{r.e1rm}kg</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
