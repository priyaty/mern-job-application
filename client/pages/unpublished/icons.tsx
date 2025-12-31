import fs from 'fs';
import path from 'path';
import { GetStaticProps } from 'next';
import React from 'react';
import SvgIcon from '@/components/atoms/svg-icon';
import Link from 'next/link';

interface FileData {
  filename: string;
  content: string;
}

interface IconsPageProps {
  files: FileData[];
}

const IconsPage: React.FC<IconsPageProps> = ({ files }) => {
  return (
    <div>
      <h1>List of Icons:</h1>
      Refer: <Link href="https://www.flaticon.com/search?word=arrow&type=uicon" target="_blank" >Icons source</Link>
      <ul>
        {files.map((file, index) => {
            const iconName = file.filename.split(".")[0];            
            return (
                <li key={index}>
                  <SvgIcon name={iconName} />
                </li>
              )
        })}
      </ul>
    </div>
  );
};

export const getStaticProps: GetStaticProps<IconsPageProps> = async () => {
  const folderPath = path.join(process.cwd(), 'assets/icons');         // constructs the absolute path to the folder name mentioned in project directory
  const filenames = fs.readdirSync(folderPath);     //reads the directory synchronously to get filenames

  //Each file's content is read using fs.readFileSync(filePath, 'utf-8') and stored in the files array.

  const files: FileData[] = filenames.map((filename) => {
    const filePath = path.join(folderPath, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    // console.log(filePath);
    
    return {
      filename,
      content: fileContent,
    };
  });

  if (process.env.NODE_ENV !== 'development') {
    return {
      notFound: true, // Returns a 404 page
    };
  }

  return {
    props: {
      files,
    },
  };
};

// Can use only one of the 2, either getStaticProps or getServerSideProps
// export const getServerSideProps = async () => {
//   if (process.env.NODE_ENV !== 'development') {
//     return {
//       notFound: true, // Returns a 404 page
//     };
//   }

//   return {
//     props: {}, // Page is accessible only in development
//   };
// };

export default IconsPage;
