cmake_minimum_required(VERSION 3.12)
project(drogon_demo)

set(CMAKE_INCLUDE_CURRENT_DIR ON)
set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(EXECUTABLE_OUTPUT_PATH ${PROJECT_SOURCE_DIR}/bin)
set(LIBRARY_OUTPUT_PATH ${PROJECT_SOURCE_DIR}/lib)
set(CMAKE_RUNTIME_OUTPUT_DIRECTORY_DEBUG ${PROJECT_SOURCE_DIR}/bin)
set(CMAKE_RUNTIME_OUTPUT_DIRECTORY_RELEASE ${PROJECT_SOURCE_DIR}/bin)
set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${PROJECT_SOURCE_DIR}/bin)
set(CMAKE_OBJECT_PATH_MAX 2048)

set(CMAKE_CXX_STANDARD 17)

find_package(Drogon REQUIRED)

add_executable(drogon_demo main.cpp "controllers/DataWebSocket.h" "controllers/DataWebSocket.cpp")
target_link_libraries(drogon_demo PRIVATE Drogon::Drogon)