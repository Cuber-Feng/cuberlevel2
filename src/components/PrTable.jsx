import { officialEventIds, eventKind, myRound, formatTime } from '../helper/tools.js';
import CubeIcon from "../components/CubeIcon.jsx";

export default function PrTable({ scoreList = null, archived = false }) {
  return (
    <div className="personal-records table-container">
      <table>
        <thead>
          <tr>
            <th className="event-name">Event</th>
            {!archived && (<th className='event-score'>Score</th>)}
            <th className="event-data">NR</th>
            <th className="event-data">CR</th>
            <th className="event-data">WR</th>
            <th className="event-data">Single</th>
            <th className="event-data">Average</th>
            <th className="event-data">WR</th>
            <th className="event-data">CR</th>
            <th className="event-data">NR</th>
          </tr>
        </thead>
        <tbody>
          {scoreList.map((row) => {
            const event_id = row[0]; // First element used as key
            if (officialEventIds.includes(event_id) ^ archived) {
              return (
                <tr key={event_id}>
                  {row.map((cell, colIndex) =>
                    colIndex === 0 ? (
                      <td key={colIndex} className="event-name">
                        <CubeIcon eventId={cell} />
                      </td>
                    ) : colIndex === 1 && !archived ? ( // the score of this event
                      <td key={colIndex} className='event-score'>
                        {cell >= 0 ? (Math.round(cell * 100) / 100).toFixed(2) : 'N/A'}
                      </td>
                    ) : colIndex == 5 || colIndex == 6 ? (
                      <td key={colIndex} className='event-data'>
                        {formatTime(event_id, cell, colIndex == 6 ? 'average' : 'single')}
                      </td>
                    ) : colIndex == 1 && archived ?
                      (<></>)
                      : (
                        <td key={colIndex} className='event-data'>
                          {cell}
                        </td>
                      )
                  )}
                </tr>
              );
            }
          })}
        </tbody>
      </table>
    </div>
  );
}