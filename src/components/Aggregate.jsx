import { officialEventIds, eventKind, myRound } from '../helper/tools.js';

export default function Aggregate({ displayContents: scoreList = null }) {
  let score_all = 0, cnt_attend = 0, cnt_all = officialEventIds.length - 1;//now the fto is in official list, but no comp, so -1
  let kindsum = {}, kindcnt = {}, kindscore = {};
  for (const key of Object.keys(eventKind)) {
    kindcnt[key] = 0;
    kindsum[key] = 0;
  }
  scoreList.map((row) => {
    const cur_id = row[0];
    const cur_score = Math.max(row[1], 0); // handle the -1 score
    if (officialEventIds.includes(cur_id)) {
      score_all += cur_score;
      cnt_attend += 1;
      for (const key of Object.keys(eventKind)) {
        if (eventKind[key].includes(cur_id)) {
          kindcnt[key] += 1;
          kindsum[key] += cur_score;
        }
      }
    }
  });
  for (const key of Object.keys(kindsum)) {
    if (kindcnt[key] != 0 && kindsum[key]>0) {
      kindscore[key] = kindsum[key] / kindcnt[key];
    }
  }
  console.log(kindsum, kindcnt, kindscore);
  return (scoreList && (
    <div className="aggregate-scores">
      <h2>Maple Scores</h2>
      <div>
        <div className='entry'>All events ({cnt_all}): {myRound(score_all / cnt_all, 2)} </div>
        <div className='entry'>Events with result ({cnt_attend}): {myRound(score_all / cnt_attend, 2)}</div>
      </div>
      <div>{Object.keys(kindscore).map((key) => (
        <div key={key} className='entry'>
          {key.toLocaleUpperCase()}: {myRound(kindscore[key], 2)}
        </div>
      ))}
      </div>
    </div>)
  )
}

/**
Sample personData:
{
    "person": {
        "name": "Feliks Zemdegs",
        "gender": "m",
        "url": "https://www.worldcubeassociation.org/persons/2009ZEMD01",
        "country": {
            "id": "Australia",
            "name": "Australia",
            "continent_id": "_Oceania",
            "iso2": "AU"
        },
        "delegate_status": null,
        "class": "person",
        "teams": [],
        "avatar": {
            "id": 2644,
            "status": "approved",
            "thumbnail_crop_x": null,
            "thumbnail_crop_y": null,
            "thumbnail_crop_w": null,
            "thumbnail_crop_h": null,
            "url": "https://avatars.worldcubeassociation.org/uploads/user/avatar/2009ZEMD01/1694083136.jpg",
            "thumb_url": "https://avatars.worldcubeassociation.org/uploads/user/avatar/2009ZEMD01/1694083136_thumb.jpg",
            "is_default": false,
            "can_edit_thumbnail": false
        },
        "wca_id": "2009ZEMD01",
        "country_iso2": "AU",
        "id": "2009ZEMD01"
    },
    "competition_count": 179,
    "personal_records": {
        "222": {
            "single": {
                "id": 279,
                "person_id": "2009ZEMD01",
                "event_id": "222",
                "best": 71,
                "world_rank": 262,
                "continent_rank": 46,
                "country_rank": 30
            },
            "average": {
                "id": 212,
                "person_id": "2009ZEMD01",
                "event_id": "222",
                "best": 145,
                "world_rank": 206,
                "continent_rank": 16,
                "country_rank": 10
            }
        },
        "333": {
            "single": {
                "id": 191335,
                "person_id": "2009ZEMD01",
                "event_id": "333",
                "best": 412,
                "world_rank": 57,
                "continent_rank": 4,
                "country_rank": 4
            },
            "average": {
                "id": 186293,
                "person_id": "2009ZEMD01",
                "event_id": "333",
                "best": 553,
                "world_rank": 53,
                "continent_rank": 2,
                "country_rank": 2
            }
        },
        "444": {
            "single": {
                "id": 591897,
                "person_id": "2009ZEMD01",
                "event_id": "444",
                "best": 1798,
                "world_rank": 13,
                "continent_rank": 1,
                "country_rank": 1
            },
            "average": {
                "id": 544492,
                "person_id": "2009ZEMD01",
                "event_id": "444",
                "best": 2157,
                "world_rank": 16,
                "continent_rank": 1,
                "country_rank": 1
            }
        },
        "555": {
            "single": {
                "id": 680071,
                "person_id": "2009ZEMD01",
                "event_id": "555",
                "best": 3618,
                "world_rank": 18,
                "continent_rank": 2,
                "country_rank": 1
            },
            "average": {
                "id": 601084,
                "person_id": "2009ZEMD01",
                "event_id": "555",
                "best": 4010,
                "world_rank": 14,
                "continent_rank": 1,
                "country_rank": 1
            }
        },
        "666": {
            "single": {
                "id": 723159,
                "person_id": "2009ZEMD01",
                "event_id": "666",
                "best": 6926,
                "world_rank": 22,
                "continent_rank": 1,
                "country_rank": 1
            },
            "average": {
                "id": 628693,
                "person_id": "2009ZEMD01",
                "event_id": "666",
                "best": 7396,
                "world_rank": 17,
                "continent_rank": 1,
                "country_rank": 1
            }
        },
        "777": {
            "single": {
                "id": 741111,
                "person_id": "2009ZEMD01",
                "event_id": "777",
                "best": 10599,
                "world_rank": 19,
                "continent_rank": 1,
                "country_rank": 1
            },
            "average": {
                "id": 641879,
                "person_id": "2009ZEMD01",
                "event_id": "777",
                "best": 11348,
                "world_rank": 20,
                "continent_rank": 1,
                "country_rank": 1
            }
        },
        "333bf": {
            "single": {
                "id": 484213,
                "person_id": "2009ZEMD01",
                "event_id": "333bf",
                "best": 3437,
                "world_rank": 678,
                "continent_rank": 38,
                "country_rank": 27
            },
            "average": {
                "id": 473654,
                "person_id": "2009ZEMD01",
                "event_id": "333bf",
                "best": 4713,
                "world_rank": 555,
                "continent_rank": 35,
                "country_rank": 26
            }
        },
        "333fm": {
            "single": {
                "id": 496609,
                "person_id": "2009ZEMD01",
                "event_id": "333fm",
                "best": 24,
                "world_rank": 510,
                "continent_rank": 25,
                "country_rank": 19
            },
            "average": {
                "id": 477300,
                "person_id": "2009ZEMD01",
                "event_id": "333fm",
                "best": 2733,
                "world_rank": 376,
                "continent_rank": 21,
                "country_rank": 17
            }
        },
        "333mbf": {
            "single": {
                "id": 512405,
                "person_id": "2009ZEMD01",
                "event_id": "333mbf",
                "best": 880282100,
                "world_rank": 599,
                "continent_rank": 42,
                "country_rank": 30
            }
        },
        "333oh": {
            "single": {
                "id": 516344,
                "person_id": "2009ZEMD01",
                "event_id": "333oh",
                "best": 688,
                "world_rank": 45,
                "continent_rank": 3,
                "country_rank": 1
            },
            "average": {
                "id": 485514,
                "person_id": "2009ZEMD01",
                "event_id": "333oh",
                "best": 960,
                "world_rank": 56,
                "continent_rank": 7,
                "country_rank": 3
            }
        },
        "444bf": {
            "single": {
                "id": 678096,
                "person_id": "2009ZEMD01",
                "event_id": "444bf",
                "best": 21780,
                "world_rank": 263,
                "continent_rank": 17,
                "country_rank": 14
            }
        },
        "555bf": {
            "single": {
                "id": 722310,
                "person_id": "2009ZEMD01",
                "event_id": "555bf",
                "best": 71600,
                "world_rank": 327,
                "continent_rank": 20,
                "country_rank": 15
            }
        },
        "clock": {
            "single": {
                "id": 762030,
                "person_id": "2009ZEMD01",
                "event_id": "clock",
                "best": 881,
                "world_rank": 6281,
                "continent_rank": 304,
                "country_rank": 224
            },
            "average": {
                "id": 659929,
                "person_id": "2009ZEMD01",
                "event_id": "clock",
                "best": 1180,
                "world_rank": 7849,
                "continent_rank": 370,
                "country_rank": 274
            }
        },
        "magic": {
            "single": {
                "id": 790027,
                "person_id": "2009ZEMD01",
                "event_id": "magic",
                "best": 130,
                "world_rank": 823,
                "continent_rank": 4,
                "country_rank": 4
            },
            "average": {
                "id": 678489,
                "person_id": "2009ZEMD01",
                "event_id": "magic",
                "best": 139,
                "world_rank": 430,
                "continent_rank": 4,
                "country_rank": 4
            }
        },
        "minx": {
            "single": {
                "id": 794258,
                "person_id": "2009ZEMD01",
                "event_id": "minx",
                "best": 3311,
                "world_rank": 162,
                "continent_rank": 8,
                "country_rank": 5
            },
            "average": {
                "id": 682824,
                "person_id": "2009ZEMD01",
                "event_id": "minx",
                "best": 3665,
                "world_rank": 128,
                "continent_rank": 6,
                "country_rank": 4
            }
        },
        "mmagic": {
            "single": {
                "id": 831427,
                "person_id": "2009ZEMD01",
                "event_id": "mmagic",
                "best": 552,
                "world_rank": 1619,
                "continent_rank": 23,
                "country_rank": 20
            },
            "average": {
                "id": 705833,
                "person_id": "2009ZEMD01",
                "event_id": "mmagic",
                "best": 674,
                "world_rank": 1608,
                "continent_rank": 24,
                "country_rank": 20
            }
        },
        "pyram": {
            "single": {
                "id": 834111,
                "person_id": "2009ZEMD01",
                "event_id": "pyram",
                "best": 227,
                "world_rank": 2213,
                "continent_rank": 132,
                "country_rank": 84
            },
            "average": {
                "id": 709212,
                "person_id": "2009ZEMD01",
                "event_id": "pyram",
                "best": 420,
                "world_rank": 2935,
                "continent_rank": 161,
                "country_rank": 114
            }
        },
        "skewb": {
            "single": {
                "id": 965744,
                "person_id": "2009ZEMD01",
                "event_id": "skewb",
                "best": 220,
                "world_rank": 1448,
                "continent_rank": 93,
                "country_rank": 69
            },
            "average": {
                "id": 837106,
                "person_id": "2009ZEMD01",
                "event_id": "skewb",
                "best": 508,
                "world_rank": 3486,
                "continent_rank": 180,
                "country_rank": 137
            }
        },
        "sq1": {
            "single": {
                "id": 1040427,
                "person_id": "2009ZEMD01",
                "event_id": "sq1",
                "best": 899,
                "world_rank": 1169,
                "continent_rank": 64,
                "country_rank": 50
            },
            "average": {
                "id": 906667,
                "person_id": "2009ZEMD01",
                "event_id": "sq1",
                "best": 1258,
                "world_rank": 1175,
                "continent_rank": 64,
                "country_rank": 46
            }
        }
    },
    "medals": {
        "gold": 806,
        "silver": 168,
        "bronze": 82,
        "total": 1056
    },
    "records": {
        "national": 7,
        "continental": 228,
        "world": 121,
        "total": 356
    },
    "total_solves": 11358
}
 */