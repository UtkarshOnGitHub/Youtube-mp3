"use client";

import { useState } from "react";
import { PlaceholdersAndVanishInput } from "../Ui/placeholders-and-vanish-input";
import FileCard from "../Ui/FileCard";
import { Loader, MultiStepLoader } from "../Ui/MultiStepLoader";

export function InputWithTag() {
  const placeholders = [
    "Paste Your Link Here",
    "Maze kro bina Ads k download kro",
    "Subscribe to Noxious Beats",
    "Follow On Instagram"
  ];


  const Loadingstate = [
    {value:0,text:'Loading'},
    {value:1,text:'Extracting ID'},
    {value:2,text:'Downloading Video'},
  ]
  const [value, setValue] = useState(null);
  const [link , setLink] = useState('')
  const [loader , setIsLoader] = useState(false)

  const handleChange = (e) => {
    let id = extractYouTubeID(e.target.value);
    setLink(id)
  };

  const extractYouTubeID = (url) => {
    try {
      const shortPattern = /youtu\.be\/([^?&]+)/; // Matches youtu.be format
      const longPattern = /[?&]v=([^?&]+)/; // Matches youtube.com/watch?v= format
  
      const shortMatch = url.match(shortPattern);
      if (shortMatch) return shortMatch[1];
  
      const longMatch = url.match(longPattern);
      if (longMatch) return longMatch[1];

    } catch (error) {
      return null;
    }
  };

  const onSubmit = async(e) => {
    e.preventDefault();
    setIsLoader(true)
    setValue(null)
    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: link }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Download request failed");
      }
      setValue(result)
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoader(false)
    }
  };

//   if(loader){
//     return<>
//         <Loader isLoading={loader}/>
//     </>
//   }
  return (
    <div className="h-[40rem] flex flex-col justify-center  items-center px-4">
      <h2 className="mb-10 sm:mb-10 text-xl text-center sm:text-5xl text-white">
        Paste your Link Here (By Noxious)
      </h2>
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />
      {loader ? <Loader isLoading={loader} /> : null}
      {value ? <FileCard file={value} /> : null}
    </div>
  );
}
