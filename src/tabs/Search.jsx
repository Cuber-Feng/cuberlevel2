import "../styles/search.css";
/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { idToEventName, codeToFlag, formatTime, getScore, officialEventIds } from '../helper/tools.js';
import { useSearchParams } from "react-router-dom";
import csvUrl from "../assets/data/event_rank_summary.csv?url";
import CubeIcon from "../components/CubeIcon.jsx";
import Aggregate from "../components/Aggregate.jsx";

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [wcaId, setWcaId] = useState(() => {
    return searchParams.get("wcaId") || localStorage.getItem('lastSearchedWcaId') || '';
  });
  const [personData, setPersonData] = useState(null);
  const [error, setError] = useState(null);
  const [pRecords, setPRecords] = useState([]);
  const [scoreData, setSData] = useState([]);
  const [displayContents, setDis] = useState([]);
  const [archiveEvents, setArchiveEvents] = useState(false);
  useEffect(() => {
    fetch(csvUrl)
      .then((res) => res.text())
      .then((text) => {
        const rows = text
          .trim()
          .split("\n")
          .map((row) => row.split(","));
        setSData(rows);
      });
  }, []);

  const handleSearchVal = async (val) => {
    setArchiveEvents(false);
    // e.preventDefault();
    if (!wcaId.trim()) return;
    setError(null);
    try {
      const url = `https://www.worldcubeassociation.org/api/v0/persons/${val}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Competitor not found.');
      }

      const data = await response.json();
      console.log('get', data);
      setPersonData(data);
      setPRecords(data.personal_records);
      localStorage.setItem('lastSearchedWcaId', val.toUpperCase());
    } catch (err) {
      setError(err.message);
      setPersonData(null);
    }
  };

  const handleSearch = async (e) => {
    setArchiveEvents(false);
    e.preventDefault();
    if (!wcaId.trim()) return;
    setError(null);
    try {
      const url = `https://www.worldcubeassociation.org/api/v0/persons/${wcaId}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Competitor not found.');
      }
      const data = await response.json();
      console.log('get', data);
      setPersonData(data);
      setPRecords(data.personal_records);
      localStorage.setItem('lastSearchedWcaId', wcaId.toUpperCase());
    } catch (err) {
      setError(err.message);
      setPersonData(null);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleSearchVal(wcaId); // Trigger search on initial load
  }, []);

  const handleChange = (val) => {
    setWcaId(val);
    localStorage.setItem('savedInputValue', val);
    if (val.length >= 10) {
      handleSearchVal(val);
      setSearchParams({wcaId: val.toUpperCase()});
    }
  };

  useEffect(() => {
    if (scoreData.length > 0 && pRecords) {
      console.log("good");
      console.log(scoreData, pRecords);
      let dis = [];
      Object.entries(pRecords).map(([eventId, data]) => {
        if (!officialEventIds.includes(eventId)) {setArchiveEvents(true); console.log(`archived event: ${eventId}`)}
        let row = [];
        let s = getScore(eventId, scoreData, data.single.best, data.average ? data.average.best : -1);
        row.push(eventId, s, data.single.country_rank, data.single.continent_rank, data.single.world_rank, data.single.best);
        data.average
          ? row.push(data.average.best, data.average.world_rank, data.average.continent_rank, data.average.country_rank)
          : row.push("-", "-", "-", "-")
          ;
        // console.log(row);
        dis.push(row);
      });
      dis.sort((a, b) => b[1] - a[1]);
      console.log(dis);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDis(dis);
    }
  }, [scoreData, pRecords]);

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={wcaId}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search WCA ID"
        />
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {personData && (
        <div>
          <div className="cuber-info">
            <img src={personData.person.avatar.url} alt={`${personData.person.name}'s avatar`} className="avatar" />
            <div className="cuber-details">
              <div className='name'>{codeToFlag(personData.person.country_iso2)}&nbsp;{personData.person.name}&nbsp;{personData.person.gender == 'm' ? '♂️' : (personData.person.gender == 'f' ? '♀️' : '')}</div>
              <div className="other-info">
                <a href={personData.person.url} target="_blank" rel="noopener noreferrer">
                  {personData.person.wca_id}
                </a>
                <div>Comps: {personData.competition_count}</div>
                <div>Solves: {personData.total_solves}</div>
              </div>
            </div>
          </div>
          <Aggregate displayContents = {displayContents}/>
          <h2>Personal Records</h2>
          <div className="personal-records table-container">
            <table>
              <thead>
                <tr>
                  <th className="event-name">Event</th>
                  <th className='event-score'>Score</th>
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
                {displayContents.map((row) => {
                  const event_id = row[0]; // First element used as key
                  if (officialEventIds.includes(event_id)) {
                    return (
                      <tr key={event_id}>
                        {row.map((cell, colIndex) =>
                          colIndex === 0 ? (
                            <td key={colIndex} className="event-name">
                              <CubeIcon eventId={cell} />
                            </td>
                          ) : colIndex === 1 ? ( // the score of this event
                            <td key={colIndex} className='event-score'>
                              {cell >= 0 ? (Math.round(cell * 100) / 100).toFixed(2) : 'N/A'}
                            </td>
                          ) : colIndex == 5 || colIndex == 6 ? (
                            <td key={colIndex} className='event-data'>
                              {formatTime(event_id, cell, colIndex == 6 ? 'average' : 'single')}
                            </td>
                          ) : (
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

          {archiveEvents && (<>
          <h2 className="archive-title">Archived Events</h2>
            <div className="archive-events-table table-container">
              <table>
                <thead>
                  <tr>
                    <th className="event-name">Event</th>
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
                  {displayContents.map((row) => {
                    const event_id = row[0]; // First element used as key
                    if (!officialEventIds.includes(event_id)) {
                      return (
                        <tr key={event_id}>
                          {row.map((cell, colIndex) =>
                            colIndex === 0 ? (
                              <td key={colIndex} className="event-name">
                                <CubeIcon eventId={cell} />
                              </td>
                            ) : colIndex === 1 ? (<></>) : colIndex == 5 || colIndex == 6 ? (
                              <td key={colIndex} className='event-data'>
                                {formatTime(event_id, cell, colIndex == 6 ? 'average' : 'single')}
                              </td>
                            ) : (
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
          </>)
          }
        </div>
      )}
    </div>
  );
}