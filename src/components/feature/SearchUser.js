import {useEffect, useRef, useState} from "react";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";
import Str from "../../dev/localization";

const SearchUser = ({selectUser, name, formik, defaultUser = ""}) => {
    const value = formik.values[name]
    const [searchKey, setSearchKey] = useState("");
    const [selectedItem, setSelectedItem] = useState({});
    const [userList, setUserList] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef(null)
    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    useEffect(() => {
        if (value == "") {
            setSelectedItem({})
            setSearchKey("")
        }
    }, [value])
    useEffect(() => {
        setSearchKey(defaultUser)
    }, [defaultUser])
    const fetchUsers = async (query) => {
        if (query.length >= 3) {
            setLoading(true);
            try {
                const result = await Api.get(ApiUrls.searchUser(ApiUrls.query({SearchParam: query})))
                const users = result.data.map(item => {
                    return {value: item.userID, label: `${item.firstName + ' ' + item.lastName} (${item.nationalCode})` }
                })
                setUserList(users);
                setIsDropdownOpen(true);
            } catch (error) {
                console.error('Error fetching users:', error);
                setUserList([]);
            } finally {
                setLoading(false);
            }
        }
    };
    useEffect(() => {
        const handler = setTimeout(() => {
            if (searchKey !== selectedItem.label) {
                fetchUsers(searchKey);
            }
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [searchKey, selectedItem]);

    const handleInputChange = (e) => {
        setSearchKey(e.target.value);
        setSelectedItem({});
    };

    const handleUserClick = (user) => {
        setSelectedItem(user);
        setUserList([]);
        setIsDropdownOpen(false);
        selectUser(user.value)
        setSearchKey(user.label)
    };
    return (
        <div className="user-search-container" ref={dropdownRef}>
            <input
                type="text"
                name={name}
                value={searchKey}
                onChange={handleInputChange}
                className="form-control"
                placeholder={Str.userSearchPlaceholder}
            />
            {loading && <div>Loading...</div>}
            {isDropdownOpen && userList.length > 0 && (
                <ul className="user-search-list">
                    {userList.map(user => (
                        <li
                            key={user.value}
                            className="user-search-item"
                            onClick={() => handleUserClick(user)}
                        >
                            {user.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
export default SearchUser