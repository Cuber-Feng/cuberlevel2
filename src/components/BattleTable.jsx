import { officialEventIds, eventKind, myRound, formatTime } from '../helper/tools.js';
import CubeIcon from "../components/CubeIcon.jsx";

export default function BattleTable({ scoreList1 = null, scoreList2 = null, personData1 = null, personData2 = null }) {
  if (!scoreList1 || !scoreList2) {
    return <div>Loading...</div>;
  }
  let mergedScoreList = [];
  officialEventIds.forEach(event_id => {
    const targetRow1 = scoreList1.find((row) => row[0] === event_id);
    const targetRow2 = scoreList2.find((row) => row[0] === event_id);
    if ((targetRow1 || targetRow2) && eventKind["silent"].includes(event_id) && event_id !== "333fm") {
      mergedScoreList.push([
        event_id,
        targetRow1 ? targetRow1[5] : "--", // Single from competitor 1
        targetRow1 ? targetRow1[1] : 0, // Score from competitor 1
        targetRow2 ? targetRow2[1] : 0, // Score from competitor 2
        targetRow2 ? targetRow2[5] : "--", // Single from competitor 2
      ]);
    }
    else if (targetRow1 || targetRow2) {
      mergedScoreList.push([
        event_id,
        targetRow1 ? targetRow1[6] : "--", // Average from competitor 1
        targetRow1 ? targetRow1[1] : 0, // Score from competitor 1
        targetRow2 ? targetRow2[1] : 0, // Score from competitor 2
        targetRow2 ? targetRow2[6] : "--",  // Average from competitor 2
      ]);
    }
  });
  console.log("personData", personData1, personData2);

  return (
    <div className="personal-records table-container">
      <table>
        <thead>
          <tr>
            <th colSpan="1" style={{ textAlign: 'center', border: "0px" }}></th>
            <th colSpan="2" style={{ textAlign: 'center', border: "0px" }}>{personData1 ? personData1.person.name : 'Competitor 1'}</th>
            <th colSpan="2" style={{ textAlign: 'center', border: "0px" }}>{personData2 ? personData2.person.name : 'Competitor 2'}</th>
          </tr>
          <tr>
            <th className="event-name">Event</th>
            <th className="event-result">Result</th>
            <th className='event-score'>Score</th>
            <th className='event-score'>Score</th>
            <th className="event-result">Result</th>
          </tr>
        </thead>
        <tbody>
          {mergedScoreList.map((row) => {
            const event_id = row[0]; // First element used as key
            if (officialEventIds.includes(event_id)) {
              return (
                <tr key={event_id}>
                  {row.map((cell, colIndex) =>
                    colIndex === 0 ? (
                      <td key={colIndex} className="event-name">
                        <CubeIcon eventId={cell} />
                      </td>
                    ) : colIndex === 2 && row[2] > row[3] ? ( // the score of this event
                      <td key={colIndex} className='event-score'>
                        {cell >= 0 ? (myRound(cell, 2)) : 'N/A'}
                      </td>
                    ) : colIndex === 3 && row[3] > row[2] ? ( // the score of this event
                      <td key={colIndex} className='event-score'>
                        {cell >= 0 ? (myRound(cell, 2)) : 'N/A'}
                      </td>
                    ) : colIndex === 3 || colIndex === 2 ? ( // the score of this event
                      <td key={colIndex} className='event-bad-score'>
                        {cell >= 0 ? (myRound(cell, 2)) : 'N/A'}
                      </td>
                    ) : colIndex === 1 || colIndex === 4 ? ( // the result of this event
                      <td key={colIndex} className='event-result'>
                        {cell >= 0 ? (formatTime(event_id, cell, 'average')) : 'N/A'}
                      </td>
                    ) : (
                      null
                      // <td key={colIndex} className='event-data'>
                      //   {cell}
                      // </td>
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