class CreateAttendances < ActiveRecord::Migration[8.0]
  def change
    create_table :attendances do |t|
      t.integer :doctor_id
      t.date :date
      t.integer :status
      t.time :check_in
      t.time :check_out
      t.text :notes

      t.timestamps
    end
    add_index :attendances, :doctor_id
    add_index :attendances, [ :doctor_id, :date ], unique: true
  end
end
