import React, { createContext, useContext, useState, useEffect } from 'react';

const MemorialContext = createContext();

export const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyIDF-OiuI6BEEYkInrJ4gaX2EttJk407fKPEkY0vgCZv5MJqYP3NURylMS5k_koT7poA/exec';

export const MemorialProvider = ({ children }) => {
    const [data, setData] = useState({
        tributes: [],
        gallery: [],
        lifeStory: [],
        funeralProgram: [],
        hymns: [],
        familyTributes: [],
        memorialInfo: []
    });
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            console.log('Fetching memorial data from:', SCRIPT_URL);
            const res = await fetch(`${SCRIPT_URL}?action=get_all_data`);
            const json = await res.json();
            console.log('Fetched data:', json);

            if (json && !json.error) {
                setData(prev => ({
                    tributes: json.tributes || prev.tributes,
                    gallery: json.gallery || prev.gallery,
                    lifeStory: json.lifeStory || prev.lifeStory,
                    funeralProgram: json.funeralProgram || prev.funeralProgram,
                    hymns: json.hymns || prev.hymns,
                    familyTributes: json.familyTributes || prev.familyTributes,
                    memorialInfo: json.memorialInfo || prev.memorialInfo
                }));
            } else {
                console.error('Backend returned error:', json?.error || 'Unknown error');
            }
        } catch (err) {
            console.error('Error fetching memorial data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const userUUID = localStorage.getItem('user_uuid') || (() => {
        const id = crypto.randomUUID();
        localStorage.setItem('user_uuid', id);
        return id;
    })();

    return (
        <MemorialContext.Provider value={{ data, loading, fetchData, userUUID }}>
            {children}
        </MemorialContext.Provider>
    );
};

export const useMemorial = () => useContext(MemorialContext);
