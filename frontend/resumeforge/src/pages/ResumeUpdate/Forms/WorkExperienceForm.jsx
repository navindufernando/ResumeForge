import React from 'react'
import Input from '../../../components/Inputs/Input'
import { LuPlus, LuTrash2 } from 'react-icons/lu'

const WorkExperienceForm = ({workExperience, updateArrayItem, addArrayItem, removeArrayItem}) => {
  return (
    <div className=''>
        <h2 className=''> Work Experience </h2>

        <div className=''>
            {workExperience?.map((item, index) => (
                <div
                    key={index}
                    className=''
                >

                    <div className=''>
                        <Input
                            label= "company"
                            placeholder="ABC Pvt Ltd"
                            type="text"
                            value={experience.company || ""}
                            onChange={({ target }) => 
                                updateArrayItem(index, "company", target.value)
                            }
                        />

                        <Input
                            label= "designation"
                            placeholder="Software Engineer"
                            type="text"
                            value={experience.role || ""}
                            onChange={({ target }) => 
                                updateArrayItem(index, "role", target.value)
                            }
                        />

                        <Input
                            label= "Start date"
                            placeholder="MM/YYYY"
                            type="text"
                            value={experience.startDate || ""}
                            onChange={({ target }) => 
                                updateArrayItem(index, "startDate", target.value)
                            }
                        />

                        <Input
                            label= "End date"
                            placeholder="MM/YYYY or Present"
                            type="text"
                            value={experience.endDate || ""}
                            onChange={({ target }) => 
                                updateArrayItem(index, "endDate", target.value)
                            }
                        />
                    </div>

                    <div className=''>
                        <label className=''>Description</label>
                        <textarea 
                            placeholder='what did you do in this role?'
                            className=''
                            rows={3}
                            value={experience.description || ""}
                            onChange={({ target }) => 
                                updateArrayItem(index, "description", target.value)
                            }
                        />
                    </div>

                    {workExperience.length > 1 && (
                        <button 
                            type='button'
                            className=''
                            onClick={() => removeArrayItem(index)}
                        >
                            <LuTrash2/>
                        </button>
                    )}
                </div>
            ))}

            <button
                type='button'
                className=''
                onClick={() => 
                    addArrayItem({
                        company: "",
                        role: "",
                        startDate: "",
                        endDate: "",
                        description: "",
                    })
                }
            >
                <LuPlus/>
                <span>Add  Work Experience</span>
            </button>
        </div>
    </div>
  )
}

export default WorkExperienceForm