import fs from 'fs';
import path from 'path';
import { GetStaticProps } from 'next';
import React from 'react';
import SvgIcon from '@/components/atoms/svg-icon';

interface FileData {
  filename: string;
  content: string;
}

interface FilesPageProps {
  files: FileData[];
}

const FilesPage: React.FC<FilesPageProps> = ({ files }) => {
  return (
    <div>
      <h1>List of Icons:</h1>
      <ul>
        {files.map((file, index) => {
            const iconName = file.filename.split(".")[0];
            console.log(iconName);
            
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

export const getStaticProps: GetStaticProps<FilesPageProps> = async () => {
  const folderPath = path.join(process.cwd(), 'icons');
  const filenames = fs.readdirSync(folderPath);

  const files: FileData[] = filenames.map((filename) => {
    const filePath = path.join(folderPath, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return {
      filename,
      content: fileContent,
    };
  });

  return {
    props: {
      files,
    },
  };
};

export default FilesPage;
