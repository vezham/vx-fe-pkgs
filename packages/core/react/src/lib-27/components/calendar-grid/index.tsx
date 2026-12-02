import { Calendar } from '@vezham/react-v3'

/** The month and year grids for a compound Calendar. */
export const CalendarGrid = () => (
  <>
    <Calendar.Grid>
      <Calendar.GridHeader>
        {day => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
      </Calendar.GridHeader>
      <Calendar.GridBody>
        {date => <Calendar.Cell date={date} />}
      </Calendar.GridBody>
    </Calendar.Grid>
    <Calendar.YearPickerGrid>
      <Calendar.YearPickerGridBody>
        {({ year }) => <Calendar.YearPickerCell year={year} />}
      </Calendar.YearPickerGridBody>
    </Calendar.YearPickerGrid>
  </>
)
