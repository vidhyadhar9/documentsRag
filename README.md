set up QDRANT account
create cluster
set up empty project
npm init
create env file and kepp Qdrant Api kaye and clusetr key
git init and add files to git ignore
npm i -dev @types/node
create a client
add tsconfig
creat a client and add data and create points
add/upsert the  points to the  collection











Home work:
try to experiment with different set of data and check it is retriving it as expected or not



rag project :
multiple private documents 
build indexing over it
and query on it




Project :

phase 1 -->Indexing
Create our knowledge base
Document loading
chunking
create embeddings (used gemini free api keys )
store the embeddings into our vector DB (used Qudrant vector DB)

phase 2 --> quering/searching

create query 
convert the query into embeddings
Retrive the relevant chunks from Vector DB
pass the query and chuncks into llm 
generate the final response
