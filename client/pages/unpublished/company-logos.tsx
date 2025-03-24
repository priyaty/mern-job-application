import React from "react";
import Visual from "@/components/molecules/visual";

const imageFiles = [
  "company-1",
  "company-2",
  "company-3",
  "company-4",
  "company-5",
  "company-6",
  "company-7",
  "company-8",
  "company-9",
  "company-10",
  "company-11",
  "company-12",
  "company-13",
  "company-14",
];

const CompanyLogosPage = () => {
  return (
    <div>
      <h1>List of Company images:</h1>
      <ul>
        {imageFiles.map((file, index) => {

        return (
            <li key={index} style={{ display: 'inline-block', padding: '10px' }}>
              <Visual
                src={`../company-logos/${file}.svg`}
                alt={""}
                height={100}
                width={100}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const getServerSideProps = async () => {
  if (process.env.NODE_ENV !== 'development') {
    return {
      notFound: true, // Returns a 404 page
    };
  }

  return {
    props: {}, // Page is accessible only in development
  };
};

export default CompanyLogosPage;
