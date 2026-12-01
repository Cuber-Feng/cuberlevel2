import "../styles/battle.css";
import { useState, useEffect } from "react";
import { idToEventName, codeToFlag, formatTime, getScore, officialEventIds } from '../helper/tools.js';
import PrTable from "../components/PrTable";
import csvUrl from "../assets/data/event_rank_summary.csv?url";
import BattleTable from "../components/BattleTable.jsx";

export default function Battle() {
  const [wcaId1, setWcaId1] = useState(() => {
    return localStorage.getItem('lastSearchedWcaId1') || '';
  });
  const [wcaId2, setWcaId2] = useState(() => {
    return localStorage.getItem('lastSearchedWcaId2') || '';
  });
  const [error, setError] = useState(null);
  const [pRecords1, setPRecords1] = useState([]);
  const [pRecords2, setPRecords2] = useState([]);
  const [personData1, setPersonData1] = useState(null);
  const [personData2, setPersonData2] = useState(null);
  const [scoreData, setSData] = useState([]);
  const [displayContents1, setDis1] = useState([]);
  const [displayContents2, setDis2] = useState([]);
  const [archiveEvents, setArchiveEvents] = useState(false);
  const battleIDs = [];

  // load the scoreData, the threshold of each score.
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

  const handleSearchVal = async (val, trigger = -1) => {
    val = val.trim().toUpperCase();
    console.log("handleSearchVal");
    setArchiveEvents(false);
    setError(null);
    try {
      const url = `https://www.worldcubeassociation.org/api/v0/persons/${val.trim()}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Competitor not found.');
      const data = await response.json();
      console.log('get', data);

      if (trigger == -1) {
        if (pRecords1.length == 0)
          setPRecords1(data.personal_records);
        else if (pRecords2.length > 0) {
          setPRecords1(pRecords2);
          setPRecords2(data.personal_records);
          console.log("move");
        } else {
          setPRecords2(data.personal_records);
        }
      } else if (trigger == 1) {
        setPRecords1(data.personal_records);
        setPersonData1(data);
      } else if (trigger == 2) {
        setPRecords2(data.personal_records);
        setPersonData2(data);
      }
      if (localStorage.getItem('lastSearchedWcaId1') != val)
        localStorage.setItem('lastSearchedWcaId2', localStorage.getItem('lastSearchedWcaId1'));
      localStorage.setItem('lastSearchedWcaId1', val.toUpperCase());
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSearch = async (e, trigger = -1) => {
    // only used when submit the form
    console.log("handleSearch");
    e.preventDefault();
    handleSearchVal(e.target.value, trigger);
  };

  const handleChange = (val, trigger = -1) => {
    if (trigger == 1) {
      setWcaId1(val);
      localStorage.setItem('savedInputValue1', val);
    } else if (trigger == 2) {
      setWcaId2(val);
      localStorage.setItem('savedInputValue2', val);
    }
    if (val.length >= 10) {
      handleSearchVal(val, trigger);
    }
  };

  useEffect(() => {
    if (wcaId1 && wcaId2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      handleSearchVal(wcaId1, 1); // Trigger search on initial load
      handleSearchVal(wcaId2, 2); // Trigger search on initial load
    }
  }, []);

  // process the data from API format to our scorelist format
  useEffect(() => {
    console.log("process the data from API format to our scorelist format");
    if (scoreData.length > 0 && pRecords1) {
      console.log("good");
      let dis = [];
      Object.entries(pRecords1).map(([eventId, data]) => {
        if (!officialEventIds.includes(eventId)) { setArchiveEvents(true); }
        let row = [];
        let s = getScore(eventId, scoreData, data.single.best, data.average ? data.average.best : -1);
        row.push(eventId, s, data.single.country_rank, data.single.continent_rank, data.single.world_rank, data.single.best);
        data.average
          ? row.push(data.average.best, data.average.world_rank, data.average.continent_rank, data.average.country_rank)
          : row.push("-", "-", "-", "-")
          ;
        dis.push(row);
      });
      dis.sort((a, b) => b[1] - a[1]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDis1(dis);
    }
    if (scoreData.length > 0 && pRecords2) {
      console.log("good");
      let dis = [];
      Object.entries(pRecords2).map(([eventId, data]) => {
        if (!officialEventIds.includes(eventId)) { setArchiveEvents(true); }
        let row = [];
        let s = getScore(eventId, scoreData, data.single.best, data.average ? data.average.best : -1);
        row.push(eventId, s, data.single.country_rank, data.single.continent_rank, data.single.world_rank, data.single.best);
        data.average
          ? row.push(data.average.best, data.average.world_rank, data.average.continent_rank, data.average.country_rank)
          : row.push("-", "-", "-", "-")
          ;
        dis.push(row);
      });
      dis.sort((a, b) => b[1] - a[1]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDis2(dis);
    }

  }, [scoreData, pRecords1, pRecords2]);

  return (<>
    <div>
      <div className="battle-search">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            value={wcaId1}
            placeholder="Search WCA ID"
            onChange={(e) => handleChange(e.target.value, 1)}
          />
        </form>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            value={wcaId2}
            placeholder="Search WCA ID"
            onChange={(e) => handleChange(e.target.value, 2)}
          />
        </form>
      </div>
      <BattleTable scoreList1={displayContents1} scoreList2={displayContents2} personData1={personData1} personData2={personData2} />
    </div>
  </>);

}